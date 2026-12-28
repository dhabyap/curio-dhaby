import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { soundEngine } from '../../lib/sound';
import { ORB_FRAG, ORB_VERT } from './shaders';

const MODES = [
  { id: 1, label: 'CHROME', wireframe: false, bg: '#F4F1EA' },
  { id: 2, label: 'AMBER', wireframe: false, bg: '#111111' },
  { id: 3, label: 'IRIDESC', wireframe: false, bg: '#FFE14D' },
  { id: 0, label: 'WIRE', wireframe: true, bg: '#CCFF00' },
];

interface BrutalistOrbLabProps {
  reducedMotion: boolean;
}

export const BrutalistOrbLab: React.FC<BrutalistOrbLabProps> = ({ reducedMotion }) => {
  const [modeIdx, setModeIdx] = useState(0);
  const [morph, setMorph] = useState(0.24);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const visibleRef = useRef(true);

  const uniformsRef = useRef<{
    uTime: { value: number };
    uMorph: { value: number };
    uMaterial: { value: number };
  } | null>(null);
  const matRef = useRef<THREE.ShaderMaterial | null>(null);
  const rotRef = useRef({ x: 0.25, y: 0.5, vx: 0, vy: 0.008, dragging: false, lx: 0, ly: 0 });

  const currentMode = MODES[modeIdx];

  useEffect(() => {
    if (uniformsRef.current) {
      uniformsRef.current.uMaterial.value = currentMode.id;
      uniformsRef.current.uMorph.value = morph;
    }
    if (matRef.current) {
      matRef.current.wireframe = currentMode.wireframe;
    }
  }, [currentMode, morph]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(host);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return () => io.disconnect();
    }

    const w = host.clientWidth || 360;
    const h = 280;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 20);
    camera.position.z = 3.9;

    const uniforms = {
      uTime: { value: 1.0 },
      uMorph: { value: morph },
      uMaterial: { value: currentMode.id },
    };
    uniformsRef.current = uniforms;

    const geo = new THREE.IcosahedronGeometry(1.16, 28);
    const mat = new THREE.ShaderMaterial({
      vertexShader: ORB_VERT,
      fragmentShader: ORB_FRAG,
      uniforms,
      wireframe: currentMode.wireframe,
    });
    matRef.current = mat;

    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const onResize = () => {
      const nw = host.clientWidth || 360;
      renderer.setSize(nw, h);
      camera.aspect = nw / h;
      camera.updateProjectionMatrix();
      if (reducedMotion) renderer.render(scene, camera);
    };
    window.addEventListener('resize', onResize);

    if (reducedMotion) {
      renderer.render(scene, camera);
      return () => {
        io.disconnect();
        window.removeEventListener('resize', onResize);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
      };
    }

    let rafId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      if (!visibleRef.current || document.hidden) {
        lastTs = now;
        return;
      }
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      uniforms.uTime.value += dt * 1.3;

      const r = rotRef.current;
      if (!r.dragging) {
        r.y += r.vy;
        r.x += r.vx;
        r.vx *= 0.94;
        r.vy = r.vy * 0.95 + 0.008 * 0.05;
      }
      mesh.rotation.x = r.x;
      mesh.rotation.y = r.y;

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, [reducedMotion]);

  return (
    <div className="brutal-box-lg bg-[#FFFFFF] flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-[#111111] text-[#F4F1EA] font-mono-brutal text-[11px]">
        <span>01 // 3D GLSL ORB</span>
        <span className="text-[#CCFF00]">DRAG 360°</span>
      </div>

      <div
        ref={hostRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          rotRef.current.dragging = true;
          rotRef.current.lx = e.clientX;
          rotRef.current.ly = e.clientY;
        }}
        onPointerMove={(e) => {
          const r = rotRef.current;
          if (!r.dragging) return;
          const dx = e.clientX - r.lx;
          const dy = e.clientY - r.ly;
          r.vy = dx * 0.012;
          r.vx = dy * 0.012;
          r.y += r.vy;
          r.x += r.vx;
          r.lx = e.clientX;
          r.ly = e.clientY;
        }}
        onPointerUp={() => {
          rotRef.current.dragging = false;
        }}
        onPointerCancel={() => {
          rotRef.current.dragging = false;
        }}
        className="h-[280px] w-full border-b-[2.5px] border-[#111111] touch-none cursor-grab active:cursor-grabbing transition-colors duration-300"
        style={{ backgroundColor: currentMode.bg }}
      />

      <div className="p-4 space-y-3.5 bg-[#F4F1EA]">
        <div className="grid grid-cols-4 gap-2">
          {MODES.map((m, idx) => (
            <button
              key={m.label}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setModeIdx(idx);
              }}
              className="brutal-btn py-1.5 px-1 text-[10px]"
              style={{
                backgroundColor: modeIdx === idx ? '#CCFF00' : '#FFFFFF',
                color: '#111111',
              }}
            >
              {m.label}
            </button>
          ))}
        </div>

        <label className="block">
          <div className="flex justify-between font-mono-brutal text-[10px] font-bold mb-1">
            <span>MORPH NOISE</span>
            <span>{Math.round(morph * 100)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={0.55}
            step={0.01}
            value={morph}
            onChange={(e) => setMorph(Number(e.target.value))}
            className="brutal-slider"
          />
        </label>
      </div>
    </div>
  );
};
