import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ScrollSculptureStageProps {
  progressRef: React.RefObject<number>;
  reducedMotion: boolean;
}

const CUBE_PALETTE = [
  0xccff00, // Acid Lime
  0xff4d1a, // Signal Orange
  0x2d5bff, // Electric Cobalt
  0xffe14d, // Sticker Yellow
  0xffffff, // Pure White
  0x1a1a1a, // Carbon Ink
];

function createToonGradient(): THREE.DataTexture {
  const colors = new Uint8Array([
    115, 115, 115, 255,
    205, 205, 205, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(colors, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(0.0001, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

interface CubeDatum {
  group: THREE.Group;
  monolithPos: THREE.Vector3;
  explodePos: THREE.Vector3;
  vortexPos: THREE.Vector3;
  wavePos: THREE.Vector3;
  spinSeed: THREE.Vector3;
  index: number;
}

export const ScrollSculptureStage: React.FC<ScrollSculptureStageProps> = ({
  progressRef,
  reducedMotion,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const visibleRef = useRef(true);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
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
      w: Math.max(280, host.clientWidth),
      h: Math.max(360, host.clientHeight),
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
    const camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 80);
    camera.position.set(0, 0, 8.6);

    const ambient = new THREE.AmbientLight(0xffffff, 0.78);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.45);
    fillLight.position.set(-6, -4, 4);
    scene.add(fillLight);

    const toonGrad = createToonGradient();
    const outlineMat = new THREE.MeshBasicMaterial({ color: 0x111111, side: THREE.BackSide });
    const sharedBoxGeo = new THREE.BoxGeometry(0.84, 0.84, 0.84);

    // Master rotating assembly
    const assembly = new THREE.Group();
    scene.add(assembly);

    // Inner hidden Signal Orange Octahedron Core revealed when the 27 cubes explode
    const coreGeo = new THREE.OctahedronGeometry(0.95, 0);
    const coreGroup = new THREE.Group();
    const coreMesh = new THREE.Mesh(
      coreGeo,
      new THREE.MeshToonMaterial({ color: 0xff4d1a, gradientMap: toonGrad })
    );
    const coreOutline = new THREE.Mesh(coreGeo, outlineMat);
    coreOutline.scale.setScalar(1.07);
    coreGroup.add(coreMesh, coreOutline);
    assembly.add(coreGroup);

    // Build 3x3x3 = 27 Cel-Shaded Neo-Brutalist Cubes with 4 precomputed 3D formations
    const cubes: CubeDatum[] = [];
    const cubeMaterials: THREE.Material[] = [];
    let idx = 0;

    for (let ix = -1; ix <= 1; ix++) {
      for (let iy = -1; iy <= 1; iy++) {
        for (let iz = -1; iz <= 1; iz++) {
          const grp = new THREE.Group();
          const colorHex = CUBE_PALETTE[(idx * 5 + Math.abs(ix + iy * 2)) % CUBE_PALETTE.length];
          const mat = new THREE.MeshToonMaterial({ color: colorHex, gradientMap: toonGrad });
          cubeMaterials.push(mat);

          const mesh = new THREE.Mesh(sharedBoxGeo, mat);
          const outline = new THREE.Mesh(sharedBoxGeo, outlineMat);
          outline.scale.setScalar(1.075);
          grp.add(mesh, outline);

          // Formation 1: Solid Tight 3x3x3 Monolith
          const monolithPos = new THREE.Vector3(ix * 0.92, iy * 0.92, iz * 0.92);

          // Formation 2: Dramatic Radial 3D Explosion opening around core
          const dir = monolithPos.clone();
          if (dir.lengthSq() < 0.001) dir.set(0, 1.4, 0);
          dir.normalize();
          const radialMag = 2.5 + (idx % 5) * 0.45;
          const explodePos = new THREE.Vector3(
            dir.x * radialMag * 1.25,
            dir.y * radialMag * 0.95,
            dir.z * radialMag * 1.15
          );

          // Formation 3: Rotating Helical Vortex Ring surrounding camera axis
          const angle = (idx / 27) * Math.PI * 4;
          const ringR = 2.6 + (idx % 3) * 0.55;
          const vortexPos = new THREE.Vector3(
            Math.cos(angle) * ringR,
            Math.sin(angle) * ringR * 0.72,
            ((idx - 13) / 13) * 3.8
          );

          // Formation 4: Crisp Neo-Brutalist Stepped Diagonal Wave
          const col = (idx % 9) - 4;
          const row = Math.floor(idx / 9) - 1;
          const wavePos = new THREE.Vector3(
            col * 0.88,
            row * 1.15 + Math.sin(col * 0.75 + row) * 0.65,
            Math.cos(col * 0.6) * 0.9
          );

          grp.position.copy(monolithPos);
          assembly.add(grp);

          cubes.push({
            group: grp,
            monolithPos,
            explodePos,
            vortexPos,
            wavePos,
            spinSeed: new THREE.Vector3(
              ((idx * 17) % 11) * 0.25 + 0.5,
              ((idx * 23) % 13) * 0.25 + 0.4,
              ((idx * 31) % 7) * 0.2 + 0.3
            ),
            index: idx,
          });
          idx += 1;
        }
      }
    }

    // Depth Tunnel: 8 bold geometric architectural square frames rushing toward camera on scroll
    const tunnelGroup = new THREE.Group();
    scene.add(tunnelGroup);
    const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(7.2, 4.8, 0.02));
    const tunnelFrames: THREE.LineSegments[] = [];
    for (let i = 0; i < 8; i++) {
      const lineMat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0x111111 : 0x2d5bff,
        transparent: true,
        opacity: 0.22,
      });
      const frame = new THREE.LineSegments(frameGeo, lineMat);
      frame.position.z = -i * 3.2;
      tunnelGroup.add(frame);
      tunnelFrames.push(frame);
    }

    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointer.y = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const next = getSize();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(next.w, next.h);
      camera.aspect = next.w / next.h;
      camera.updateProjectionMatrix();
      if (reducedMotion) renderer.render(scene, camera);
    };
    window.addEventListener('resize', onResize);

    if (reducedMotion) {
      assembly.rotation.set(0.42, 0.65, 0);
      renderer.render(scene, camera);
      return () => {
        io.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        toonGrad.dispose();
        sharedBoxGeo.dispose();
        coreGeo.dispose();
        frameGeo.dispose();
        outlineMat.dispose();
        cubeMaterials.forEach((m) => m.dispose());
        renderer.dispose();
      };
    }

    const tmpA = new THREE.Vector3();
    const tmpB = new THREE.Vector3();
    let rafId = 0;
    let lastTs = performance.now();
    let smoothProg = progressRef.current ?? 0;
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

      // Silky damped scroll scrub progress (0..1)
      const targetProg = Math.max(0, Math.min(1, progressRef.current ?? 0));
      smoothProg += (targetProg - smoothProg) * Math.min(1, dt * 10);

      pointer.sx += (pointer.x - pointer.sx) * Math.min(1, dt * 5);
      pointer.sy += (pointer.y - pointer.sy) * Math.min(1, dt * 5);

      // Phase blend weights driven by scroll progress
      const wExplode = smoothstep(0.14, 0.42, smoothProg);
      const wVortex = smoothstep(0.46, 0.72, smoothProg);
      const wWave = smoothstep(0.76, 0.96, smoothProg);

      // Update all 27 cubes across the 4 formations
      for (let i = 0; i < cubes.length; i++) {
        const c = cubes[i];
        tmpA.copy(c.monolithPos).lerp(c.explodePos, wExplode);
        tmpB.copy(tmpA).lerp(c.vortexPos, wVortex);
        c.group.position.copy(tmpB).lerp(c.wavePos, wWave);

        // Live wave motion once in phase 4
        if (wWave > 0.05) {
          c.group.position.y += Math.sin(elapsed * 2.2 + c.index * 0.45) * 0.22 * wWave;
        }

        // Individual cube spin peaks during explosion & vortex, locks crisp at monolith & wave
        const spinAmt = Math.sin(smoothProg * Math.PI) * 2.8;
        c.group.rotation.set(
          c.spinSeed.x * spinAmt + wWave * Math.sin(elapsed + c.index * 0.2) * 0.25,
          c.spinSeed.y * spinAmt,
          c.spinSeed.z * spinAmt * 0.6
        );

        // Subtle scale pulse when shifting into vortex
        const cubeScale = 1 - wVortex * 0.16 + wWave * 0.08;
        c.group.scale.setScalar(cubeScale);
      }

      // Inner Octahedron core swells dramatically when cubes explode open
      const coreVis = smoothstep(0.16, 0.36, smoothProg) * (1 - smoothstep(0.74, 0.92, smoothProg));
      coreGroup.scale.setScalar(Math.max(0.01, coreVis * 1.45));
      coreGroup.visible = coreVis > 0.02;
      coreGroup.rotation.set(elapsed * 0.9, elapsed * 1.4 + smoothProg * 6, 0);

      // Whole assembly dramatic scroll choreography rotation
      assembly.rotation.x = 0.36 + smoothProg * Math.PI * 1.35 + pointer.sy * 0.24;
      assembly.rotation.y = 0.55 + smoothProg * Math.PI * 2.4 + elapsed * 0.14 + pointer.sx * 0.32;
      assembly.rotation.z = Math.sin(smoothProg * Math.PI) * 0.38;

      // Camera dynamic zoom dolly through the exploded cluster & pull back for wave
      const zoomBell = Math.sin(smoothProg * Math.PI);
      const targetZ = 8.4 - zoomBell * 2.3 + wWave * 1.2;
      camera.position.x = pointer.sx * 0.65;
      camera.position.y = pointer.sy * 0.45;
      camera.position.z = targetZ;
      camera.lookAt(0, 0, 0);

      // Infinite depth wireframe tunnel frames rushing forward with scroll
      const totalDepth = 8 * 3.2;
      tunnelFrames.forEach((frame, i) => {
        const rawZ = ((-i * 3.2 + smoothProg * 28.0) % totalDepth + totalDepth) % totalDepth;
        frame.position.z = rawZ - totalDepth + 5.5;
        frame.rotation.z = (smoothProg * 1.6 + i * 0.14) * (i % 2 === 0 ? 1 : -1);
      });

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      toonGrad.dispose();
      sharedBoxGeo.dispose();
      coreGeo.dispose();
      frameGeo.dispose();
      outlineMat.dispose();
      cubeMaterials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, [progressRef, reducedMotion]);

  return (
    <div ref={hostRef} className="h-full w-full flex items-center justify-center">
      {fallback && (
        <div className="h-44 w-44 bg-[#CCFF00] border-[3px] border-[#111111] shadow-[10px_10px_0_#111111] rotate-12" />
      )}
    </div>
  );
};
