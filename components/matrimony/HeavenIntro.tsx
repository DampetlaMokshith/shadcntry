"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./subscription.module.css";

interface HeavenIntroProps {
  onComplete: () => void;
}

export function HeavenIntro({ onComplete }: HeavenIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // ── Reduced-motion: skip intro immediately ───────────
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      onCompleteRef.current();
      return;
    }

    // ── Renderer ─────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // ── Scene ─────────────────────────────────────────────
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xfff6e0, 0.028);

    // ── Camera ────────────────────────────────────────────
    const camera = new THREE.PerspectiveCamera(
      58,
      window.innerWidth / window.innerHeight,
      0.1,
      300
    );
    camera.position.set(0, 2.5, 18);
    camera.lookAt(0, 4, 0);

    // ── Sky background — full-screen quad with shader ─────
    const skyGeo = new THREE.PlaneGeometry(2, 2);
    const skyMat = new THREE.ShaderMaterial({
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uTopColor: { value: new THREE.Color(0x3a7fd5) },
        uMidColor: { value: new THREE.Color(0x89c0e8) },
        uBottomColor: { value: new THREE.Color(0xfff3d6) },
        uProgress: { value: 0.0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 1.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uBottomColor;
        uniform float uProgress;
        varying vec2 vUv;
        void main() {
          float y = vUv.y;
          vec3 col;
          if (y > 0.5) {
            col = mix(uMidColor, uTopColor, (y - 0.5) * 2.0);
          } else {
            col = mix(uBottomColor, uMidColor, y * 2.0);
          }
          // Golden tint as progress advances
          vec3 golden = vec3(1.0, 0.85, 0.35);
          col = mix(col, golden, uProgress * 0.45 * y);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const skyMesh = new THREE.Mesh(skyGeo, skyMat);
    skyMesh.renderOrder = -1;
    skyMesh.frustumCulled = false;
    scene.add(skyMesh);

    // ── Kawaii cloud builder ──────────────────────────────
    const cloudMat = new THREE.MeshLambertMaterial({
      color: 0xfffcf5,
      transparent: true,
      opacity: 0.93,
    });

    function makeCloud(
      x: number,
      y: number,
      z: number,
      scale: number
    ): THREE.Group {
      const group = new THREE.Group();
      // Puff layout for a rounded, kawaii silhouette
      const puffs: [number, number, number, number][] = [
        [0, 0, 0, 1.5],
        [-1.5, -0.25, 0.1, 1.05],
        [1.5, -0.25, 0.1, 1.05],
        [0.75, 0.65, -0.1, 0.95],
        [-0.75, 0.65, -0.1, 0.95],
        [0, 1.2, 0, 0.8],
        [-2.4, -0.5, 0.2, 0.7],
        [2.4, -0.5, 0.2, 0.7],
      ];
      for (const [cx, cy, cz, r] of puffs) {
        const geo = new THREE.SphereGeometry(r, 14, 11);
        const mesh = new THREE.Mesh(geo, cloudMat.clone());
        mesh.position.set(cx, cy, cz);
        group.add(mesh);
      }
      group.position.set(x, y, z);
      group.scale.setScalar(scale);
      return group;
    }

    const cloudConfigs: [number, number, number, number][] = [
      [-9, 6.5, -10, 1.3],
      [8, 7, -12, 1.0],
      [-5, 8.5, -16, 1.7],
      [5, 5.5, -7, 0.85],
      [-1.5, 10, -20, 2.1],
      [11, 4.5, -6, 0.75],
      [-11, 5.5, -14, 1.2],
      [2.5, 11, -22, 1.9],
      [-6, 4, -5, 0.65],
      [6, 9, -18, 1.4],
    ];
    const clouds = cloudConfigs.map(([x, y, z, s]) =>
      makeCloud(x, y, z, s)
    );
    clouds.forEach((c) => scene.add(c));

    // ── Marble staircase ──────────────────────────────────
    const stairGroup = new THREE.Group();
    const stairMat = new THREE.MeshLambertMaterial({ color: 0xf5ede0 });
    const goldRimMat = new THREE.MeshLambertMaterial({ color: 0xc9960a });
    const stepCount = 14;
    for (let i = 0; i < stepCount; i++) {
      const sGeo = new THREE.BoxGeometry(4, 0.2, 0.8);
      const step = new THREE.Mesh(sGeo, stairMat);
      step.position.set(0, i * 0.44 - 1.2, -i * 0.95 + 2.5);
      stairGroup.add(step);
      // Gold leading edge
      const rGeo = new THREE.BoxGeometry(4.08, 0.04, 0.84);
      const rim = new THREE.Mesh(rGeo, goldRimMat);
      rim.position.set(0, i * 0.44 - 0.98, -i * 0.95 + 2.5);
      stairGroup.add(rim);
    }
    stairGroup.visible = false;
    scene.add(stairGroup);

    // ── Silhouette couple ─────────────────────────────────
    function makePerson(side: "woman" | "man"): THREE.Group {
      const g = new THREE.Group();
      const bodyMat = new THREE.MeshBasicMaterial({ color: 0x18100a });
      // Torso
      const torso = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.23, 0.6, 5, 10),
        bodyMat
      );
      torso.position.y = 0.85;
      g.add(torso);
      // Head
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 14, 12),
        bodyMat
      );
      head.position.y = 1.64;
      g.add(head);
      // Hijab or kufi
      if (side === "woman") {
        // Full hijab dome
        const hijabMat = new THREE.MeshBasicMaterial({ color: 0x2a1a0e });
        const hijab = new THREE.Mesh(
          new THREE.SphereGeometry(0.3, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.7),
          hijabMat
        );
        hijab.position.y = 1.7;
        g.add(hijab);
        // Hijab drape (flat oval below)
        const drape = new THREE.Mesh(
          new THREE.CylinderGeometry(0.28, 0.42, 0.12, 14),
          hijabMat
        );
        drape.position.set(0, 1.52, 0.06);
        g.add(drape);
      } else {
        // Kufi cap
        const kufiMat = new THREE.MeshBasicMaterial({ color: 0x162010 });
        const kufi = new THREE.Mesh(
          new THREE.SphereGeometry(0.27, 14, 6, 0, Math.PI * 2, 0, Math.PI * 0.45),
          kufiMat
        );
        kufi.position.y = 1.74;
        g.add(kufi);
      }
      // Legs
      for (const lx of [-0.11, 0.11]) {
        const leg = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.1, 0.55, 4, 8),
          bodyMat
        );
        leg.position.set(lx, 0.22, 0);
        g.add(leg);
      }
      // Outstretched arm (towards center — holding hands)
      const armMat = new THREE.MeshBasicMaterial({ color: 0x18100a });
      const armDir = side === "woman" ? 1 : -1;
      const arm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.07, 0.5, 4, 6),
        armMat
      );
      arm.position.set(armDir * 0.38, 0.82, 0);
      arm.rotation.z = -armDir * 0.55;
      g.add(arm);

      g.position.x = side === "woman" ? -0.3 : 0.3;
      return g;
    }

    const woman = makePerson("woman");
    const man = makePerson("man");
    const couple = new THREE.Group();
    couple.add(woman, man);
    couple.position.set(-22, -1.2, 4);
    couple.scale.setScalar(0.78);
    couple.visible = false;
    scene.add(couple);

    // ── Divine light shaft ────────────────────────────────
    const shaftGeo = new THREE.ConeGeometry(4.5, 18, 36, 1, true);
    const shaftMat = new THREE.MeshBasicMaterial({
      color: 0xffd050,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const lightShaft = new THREE.Mesh(shaftGeo, shaftMat);
    lightShaft.position.set(0, 14, -10);
    lightShaft.rotation.z = Math.PI; // point downward
    scene.add(lightShaft);

    // ── Halo glow disc ────────────────────────────────────
    const haloGeo = new THREE.CircleGeometry(5, 40);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xffeea0,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.set(0, 8.5, -12);
    scene.add(halo);

    // ── Golden petal / particle system ────────────────────
    const PARTICLE_COUNT = 420;
    const pGeo = new THREE.BufferGeometry();
    const pPositions = new Float32Array(PARTICLE_COUNT * 3);
    const pVelocities = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 1] = Math.random() * 12 + 1;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 8;
      pVelocities[i * 3] = (Math.random() - 0.5) * 0.012;
      pVelocities[i * 3 + 1] = -Math.random() * 0.008;
      pVelocities[i * 3 + 2] = (Math.random() - 0.5) * 0.008;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xffc840,
      size: 0.12,
      transparent: true,
      opacity: 0,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ── Lighting ──────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xfff8e8, 2.2));
    const sunLight = new THREE.DirectionalLight(0xffd060, 3.5);
    sunLight.position.set(5, 18, -5);
    scene.add(sunLight);
    const fillLight = new THREE.DirectionalLight(0xa8c8ff, 1.0);
    fillLight.position.set(-8, 5, 10);
    scene.add(fillLight);

    // ── State ─────────────────────────────────────────────
    let elapsed = 0;
    let coupleMoveStarted = false;
    let cloudDissolvingStarted = false;
    let completeCalled = false;
    const clock = new THREE.Clock();

    // ── Resize ────────────────────────────────────────────
    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener("resize", onResize);

    // ── Overlay div for white flash ───────────────────────
    const flashDiv = document.createElement("div");
    flashDiv.style.cssText = `
      position: fixed; inset: 0; z-index: 60;
      background: oklch(0.97 0.04 80);
      opacity: 0;
      pointer-events: none;
      transition: opacity 1.4s cubic-bezier(0.23, 1, 0.32, 1);
    `;
    document.body.appendChild(flashDiv);

    // ── Main animation loop ───────────────────────────────
    let animId: number;

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }
    function easeInOut(t: number) {
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }
    function easeOutQuart(t: number) {
      return 1 - Math.pow(1 - t, 4);
    }

    function animate() {
      animId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;

      // ── Cloud gentle drift ───────────────────────────
      clouds.forEach((c, i) => {
        c.position.x += Math.sin(elapsed * 0.13 + i * 1.2) * 0.003;
        c.position.y += Math.cos(elapsed * 0.09 + i * 0.9) * 0.0015;
        c.rotation.y = Math.sin(elapsed * 0.07 + i) * 0.04;
      });

      // ── Camera slow breathe ──────────────────────────
      camera.position.y = 2.5 + Math.sin(elapsed * 0.25) * 0.12;

      // ── t=0.8s: show staircase, couple starts ────────
      if (elapsed > 0.8 && !coupleMoveStarted) {
        stairGroup.visible = true;
        couple.visible = true;
        coupleMoveStarted = true;
      }

      // ── t=0.8s → 5.5s: couple ascends ───────────────
      if (coupleMoveStarted && elapsed < 6) {
        const t = Math.min((elapsed - 0.8) / 4.7, 1.0);
        const eased = easeInOut(t);
        couple.position.x = lerp(-22, -0.2, easeOutQuart(t));
        couple.position.y = lerp(-1.2, 4.8, eased);
        couple.position.z = lerp(4, -9, eased);

        // subtle couple bobbing walk cycle
        couple.rotation.y = Math.sin(elapsed * 3.5) * 0.04;

        // Light shaft grows in
        shaftMat.opacity = eased * 0.22;
        haloMat.opacity = eased * 0.35;

        // Particles fade in
        pMat.opacity = eased * 0.7;

        // Sky golden shift
        (skyMat.uniforms.uProgress.value as number);
        skyMat.uniforms.uProgress.value = eased;
      }

      // ── Animate particles (drift & loop) ────────────
      if (pMat.opacity > 0) {
        const pos = pGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          pos.array[i * 3] += pVelocities[i * 3] + Math.sin(elapsed * 0.5 + i) * 0.001;
          pos.array[i * 3 + 1] += pVelocities[i * 3 + 1];
          pos.array[i * 3 + 2] += pVelocities[i * 3 + 2];
          // loop back if fallen too low
          if (pos.array[i * 3 + 1] < 0) {
            pos.array[i * 3 + 1] = 14;
          }
        }
        pos.needsUpdate = true;
      }

      // ── t=5.5s: peak glow ────────────────────────────
      if (elapsed > 5.5 && elapsed < 7) {
        const gt = (elapsed - 5.5) / 1.5;
        shaftMat.opacity = lerp(0.22, 0.55, gt);
        haloMat.opacity = lerp(0.35, 0.7, gt);
      }

      // ── t=6s: clouds dissolve outward ────────────────
      if (elapsed > 6 && !cloudDissolvingStarted) {
        cloudDissolvingStarted = true;
      }
      if (cloudDissolvingStarted && elapsed < 9) {
        const dt = Math.min((elapsed - 6) / 3.0, 1.0);
        const edt = easeOutQuart(dt);
        clouds.forEach((c, i) => {
          const angle = (i / clouds.length) * Math.PI * 2;
          c.position.x += Math.cos(angle) * edt * 0.18;
          c.position.y += 0.022;
          c.scale.setScalar(cloudConfigs[i][3] * (1 + edt * 0.4));
          c.children.forEach((child) => {
            const m = (child as THREE.Mesh).material as THREE.MeshLambertMaterial;
            if (m && m.transparent !== undefined) {
              m.opacity = Math.max(0, 0.93 - edt * 1.05);
            }
          });
        });
        // Sky fades to warm cream
        skyMat.uniforms.uProgress.value = 1 - edt * 0.3;
        const fadeBlend = edt;
        skyMat.uniforms.uTopColor.value = new THREE.Color().lerpColors(
          new THREE.Color(0x3a7fd5),
          new THREE.Color(0xfff0cc),
          fadeBlend
        );
        skyMat.uniforms.uBottomColor.value = new THREE.Color().lerpColors(
          new THREE.Color(0xfff3d6),
          new THREE.Color(0xfffaf0),
          fadeBlend
        );
      }

      // ── t=7.8s: white-cream flash + call onComplete ──
      if (elapsed > 7.8 && !completeCalled) {
        completeCalled = true;
        flashDiv.style.opacity = "1";
        setTimeout(() => {
          onCompleteRef.current();
        }, 900);
      }

      renderer.render(scene, camera);
    }

    animate();

    // ── Cleanup ───────────────────────────────────────────
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      if (flashDiv.parentNode) flashDiv.parentNode.removeChild(flashDiv);
      renderer.dispose();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m: THREE.Material) => m.dispose());
          } else {
            (mesh.material as THREE.Material).dispose();
          }
        }
      });
    };
  }, []);

  return (
    <div className={styles.introOverlay}>
      <canvas ref={canvasRef} className={styles.threeCanvas} />
    </div>
  );
}
