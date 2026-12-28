import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { ScrollMetrics } from '../../hooks/useLenisScroll';
import { soundEngine } from '../../lib/sound';

interface BrutalistHeroSceneProps {
  shapeIndex: number;
  burstTick: number;
  metricsRef: React.RefObject<ScrollMetrics>;
  reducedMotion: boolean;
  onTriggerBurst: () => void;
}

const SHAPE_COLORS = [0xccff00, 0xff4d1a, 0x2d5bff];

/** Creates a crisp 3-step cel/toon shading gradient texture for Neo-Brutalist lighting */
function createToonGradient(): THREE.DataTexture {
  const colors = new Uint8Array([
    115, 115, 115, 255,
    200, 200, 200, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(colors, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

/** Builds a mesh with an inverted-hull crisp solid black ink outline */
function createBrutalistMesh(
  geometry: THREE.BufferGeometry,
  colorHex: number,
  gradientMap: THREE.DataTexture,
  outlineScale = 1.055
): THREE.Group {
  const group = new THREE.Group();

  const fillMat = new THREE.MeshToonMaterial({
    color: colorHex,
    gradientMap,
  });
  const fillMesh = new THREE.Mesh(geometry, fillMat);

  const outlineMat = new THREE.MeshBasicMaterial({
    color: 0x111111,
    side: THREE.BackSide,
  });
  const outlineMesh = new THREE.Mesh(geometry, outlineMat);
  outlineMesh.scale.setScalar(outlineScale);

  group.add(fillMesh);
  group.add(outlineMesh);
  return group;
}

export const BrutalistHeroScene: React.FC<BrutalistHeroSceneProps> = ({
  shapeIndex,
  burstTick,
  metricsRef,
  reducedMotion,
  onTriggerBurst,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  const visibleRef = useRef(true);
  const stateRef = useRef({
    shapeIndex,
    burstVel: 0,
    burstPos: 0,
    morphScale: 1,
    rotX: 0.25,
    rotY: 0.4,
    velX: 0,
    velY: 0.008,
    pointerX: 0,
    pointerY: 0,
    dragging: false,
    moved: false,
    lastX: 0,
    lastY: 0,
  });

  // React to shape switch with tactile pop
  useEffect(() => {
    stateRef.current.shapeIndex = shapeIndex;
    stateRef.current.morphScale = 0.55;
    stateRef.current.burstVel = 0.32;
  }, [shapeIndex]);

  // React to external burst trigger
  useEffect(() => {
    if (burstTick === 0) return;
    stateRef.current.burstVel = 0.42;
    stateRef.current.velY += 0.06;
  }, [burstTick]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(host);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return () => io.disconnect();
    }

    const getSize = () => ({
      w: Math.max(260, host.clientWidth),
      h: Math.max(320, host.clientHeight),
    });

    const { w, h } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 50);
    camera.position.set(0, 0, 7.2);

    // Crisp hard graphic lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.35);
    dirLight.position.set(5, 7, 6);
    scene.add(dirLight);
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.5);
    rimLight.position.set(-6, -4, 3);
    scene.add(rimLight);

    const toonGrad = createToonGradient();
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 3 Switchable Hero Core Sculptures (all pre-built for zero-hitch switching)
    const coreGeos = [
      new THREE.TorusKnotGeometry(1.12, 0.36, 128, 22),
      new THREE.IcosahedronGeometry(1.48, 0),
      new THREE.TorusGeometry(1.22, 0.44, 24, 64),
    ];

    const coreMeshes = coreGeos.map((geo, idx) =>
      createBrutalistMesh(geo, SHAPE_COLORS[idx], toonGrad, 1.055)
    );
    const corePivot = new THREE.Group();
    coreMeshes.forEach((m, idx) => {
      m.visible = idx === stateRef.current.shapeIndex;
      corePivot.add(m);
    });
    rootGroup.add(corePivot);

    // Crisp outer geometric wireframe halo ring (classic brutalist technical blueprint look)
    const cageGeo = new THREE.IcosahedronGeometry(2.55, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageLine = new THREE.LineSegments(
      cageEdges,
      new THREE.LineBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.22 })
    );
    rootGroup.add(cageLine);

    // 7 Orbiting Neo-Brutalist Satellite Primitives at varied 3D depths
    const satSpecs: Array<{
      geo: THREE.BufferGeometry;
      color: number;
      basePos: THREE.Vector3;
      speed: number;
      phase: number;
    }> = [
      { geo: new THREE.BoxGeometry(0.62, 0.62, 0.62), color: 0xffe14d, basePos: new THREE.Vector3(-2.35, 1.25, 0.6), speed: 0.9, phase: 0.2 },
      { geo: new THREE.ConeGeometry(0.42, 0.85, 5), color: 0xff4d1a, basePos: new THREE.Vector3(2.3, 1.15, -0.4), speed: 1.1, phase: 1.5 },
      { geo: new THREE.OctahedronGeometry(0.46, 0), color: 0x2d5bff, basePos: new THREE.Vector3(2.25, -1.25, 0.75), speed: 0.85, phase: 2.7 },
      { geo: new THREE.SphereGeometry(0.38, 18, 18), color: 0xffffff, basePos: new THREE.Vector3(-2.2, -1.15, 0.9), speed: 1.0, phase: 3.9 },
      { geo: new THREE.CylinderGeometry(0.28, 0.28, 0.82, 16), color: 0xccff00, basePos: new THREE.Vector3(0.15, 2.25, -0.8), speed: 0.75, phase: 4.8 },
      { geo: new THREE.BoxGeometry(0.48, 0.48, 0.48), color: 0x111111, basePos: new THREE.Vector3(-0.35, -2.15, -0.5), speed: 1.15, phase: 5.4 },
      { geo: new THREE.TorusGeometry(0.34, 0.13, 14, 32), color: 0xffe14d, basePos: new THREE.Vector3(1.55, 0.05, 1.55), speed: 0.95, phase: 0.9 },
    ];

    const satGroups = satSpecs.map((spec) => {
      const grp = createBrutalistMesh(spec.geo, spec.color, toonGrad, 1.09);
      grp.position.copy(spec.basePos);
      rootGroup.add(grp);
      return { grp, spec };
    });

    const onResize = () => {
      const next = getSize();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(next.w, next.h);
      camera.aspect = next.w / next.h;
      camera.updateProjectionMatrix();
      if (reducedMotion) renderer.render(scene, camera);
    };
    window.addEventListener('resize', onResize);

    const onGlobalMove = (e: PointerEvent) => {
      stateRef.current.pointerX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      stateRef.current.pointerY = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };
    window.addEventListener('pointermove', onGlobalMove, { passive: true });

    if (reducedMotion) {
      renderer.render(scene, camera);
      return () => {
        io.disconnect();
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pointermove', onGlobalMove);
        toonGrad.dispose();
        cageGeo.dispose();
        cageEdges.dispose();
        coreGeos.forEach((g) => g.dispose());
        satSpecs.forEach((s) => s.geo.dispose());
        renderer.dispose();
      };
    }

    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!visibleRef.current || document.hidden) {
        lastTs = now;
        return;
      }

      const dt = Math.min(0.04, (now - lastTs) / 1000);
      lastTs = now;
      elapsed += dt;

      const st = stateRef.current;

      // Update visible core shape
      coreMeshes.forEach((m, idx) => {
        m.visible = idx === st.shapeIndex;
      });

      // Spring physics for radial click burst
      const burstForce = -52 * st.burstPos - 8.5 * st.burstVel;
      st.burstVel += burstForce * dt;
      st.burstPos += st.burstVel * dt;

      // Smooth spring scale on morph
      st.morphScale += (1 - st.morphScale) * Math.min(1, dt * 11);
      const coreScale = st.morphScale * (1 + st.burstPos * 0.28);
      corePivot.scale.setScalar(Math.max(0.4, coreScale));

      // Scroll-driven 3D parallax (scrubbed directly from Lenis scrollY)
      const scrollNorm = Math.min(1.5, (metricsRef.current?.scrollY ?? 0) / Math.max(window.innerHeight, 600));
      const scrollVel = Math.max(-1.5, Math.min(1.5, (metricsRef.current?.velocity ?? 0) * 0.015));

      if (!st.dragging) {
        st.rotY += st.velY + scrollVel * 0.03;
        st.rotX += st.velX;
        st.velX *= 0.93;
        st.velY = st.velY * 0.95 + 0.0065 * 0.05;
      }

      corePivot.rotation.set(st.rotX + scrollNorm * 0.9, st.rotY + scrollNorm * 1.4, elapsed * 0.14);
      cageLine.rotation.set(-elapsed * 0.09 + scrollNorm * 0.5, elapsed * 0.12, 0);

      // Camera subtle pointer + scroll depth parallax
      const targetCamX = st.pointerX * 0.55;
      const targetCamY = st.pointerY * 0.42 - scrollNorm * 0.65;
      const targetCamZ = 7.2 - scrollNorm * 1.1;
      camera.position.x += (targetCamX - camera.position.x) * Math.min(1, dt * 5);
      camera.position.y += (targetCamY - camera.position.y) * Math.min(1, dt * 5);
      camera.position.z += (targetCamZ - camera.position.z) * Math.min(1, dt * 5);
      camera.lookAt(0, 0, 0);

      // Orbiting satellites with bobbing, burst explosion, and scroll spread
      const spread = 1 + Math.max(0, st.burstPos) * 0.85 + scrollNorm * 0.42;
      satGroups.forEach(({ grp, spec }) => {
        const t = elapsed * spec.speed + spec.phase;
        grp.position.set(
          spec.basePos.x * spread + Math.sin(t) * 0.18,
          spec.basePos.y * spread + Math.cos(t * 1.1) * 0.22,
          spec.basePos.z * spread + Math.sin(t * 0.8) * 0.25
        );
        grp.rotation.set(t * 0.7, t * 0.9, t * 0.4);
      });

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onGlobalMove);
      toonGrad.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      coreGeos.forEach((g) => g.dispose());
      satSpecs.forEach((s) => s.geo.dispose());
      renderer.dispose();
    };
  }, [metricsRef, reducedMotion]);

  return (
    <div
      ref={hostRef}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        stateRef.current.dragging = true;
        stateRef.current.moved = false;
        stateRef.current.lastX = e.clientX;
        stateRef.current.lastY = e.clientY;
      }}
      onPointerMove={(e) => {
        const st = stateRef.current;
        if (!st.dragging) return;
        const dx = e.clientX - st.lastX;
        const dy = e.clientY - st.lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) st.moved = true;
        st.velY = dx * 0.012;
        st.velX = dy * 0.012;
        st.rotY += st.velY;
        st.rotX += st.velX;
        st.lastX = e.clientX;
        st.lastY = e.clientY;
      }}
      onPointerUp={() => {
        const st = stateRef.current;
        const wasClick = st.dragging && !st.moved;
        st.dragging = false;
        if (wasClick) {
          soundEngine.playChime(440 + st.shapeIndex * 110, 0.24);
          onTriggerBurst();
        }
      }}
      onPointerCancel={() => {
        stateRef.current.dragging = false;
      }}
      className="h-full w-full touch-none cursor-grab active:cursor-grabbing flex items-center justify-center"
    >
      {fallback && (
        <div className="h-44 w-44 rounded-full bg-[#CCFF00] border-[3px] border-[#111111] shadow-[8px_8px_0_#111111]" />
      )}
    </div>
  );
};
