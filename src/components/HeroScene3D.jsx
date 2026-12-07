import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Lightweight Three.js architectural wireframe sphere, orbital hairline ring,
 * and muted spatial embers behind the Hero stage.
 * Automatically pauses RAF when scrolled out of view or when reduced motion is enabled,
 * and cleanly disposes all GPU buffers on unmount.
 */
export default function HeroScene3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const canvas = document.createElement("canvas");
    canvas.className = "block w-full h-full pointer-events-none";
    container.appendChild(canvas);

    let renderer = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      container.removeChild(canvas);
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    const group = new THREE.Group();
    group.position.set(0, 0.25, 0);
    scene.add(group);

    // 1. Subtle crimson architectural wireframe polyhedron behind backdrop typography
    const baseIco = new THREE.IcosahedronGeometry(2.25, 1);
    const wireGeo = new THREE.WireframeGeometry(baseIco);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xc8161c,
      transparent: true,
      opacity: 0.22,
    });
    const polyWire = new THREE.LineSegments(wireGeo, wireMat);
    group.add(polyWire);

    // 2. Minimal orbital axis ring
    const ringGeo = new THREE.TorusGeometry(2.85, 0.008, 8, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf4f3f0,
      transparent: true,
      opacity: 0.14,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI * 0.38;
    orbitalRing.rotation.y = -Math.PI * 0.12;
    group.add(orbitalRing);

    // 3. Muted floating spatial coordinate particles
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const crimsonCol = new THREE.Color(0xef3d42);
    const stoneCol = new THREE.Color(0xa4a19b);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 2.6 + ((i * 73) % 100) / 36;
      const theta = ((i * 137.5) % 360) * (Math.PI / 180);
      const phi = (((i * 29) % 180) - 90) * (Math.PI / 180);

      positions[i3] = radius * Math.cos(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * 0.72;
      positions[i3 + 2] = radius * Math.cos(phi) * Math.sin(theta) * 0.55;

      const c = i % 3 === 0 ? crimsonCol : stoneCol;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(particleGeo, particleMat);
    group.add(points);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

    const updateSize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetRot = { x: 0.08, y: 0.14 };

    const handlePointerMove = (e) => {
      if (prefersReduced) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRot.y = nx * 0.26;
      targetRot.x = -ny * 0.16;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let isVisible = true;
    let rafId = null;

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !prefersReduced && rafId === null) {
          rafId = requestAnimationFrame(tick);
        } else if (!isVisible && rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let lastTime = performance.now();
    const tick = (now) => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      polyWire.rotation.y += dt * 0.09;
      polyWire.rotation.x += dt * 0.04;
      orbitalRing.rotation.z -= dt * 0.06;
      points.rotation.y -= dt * 0.05;

      // Smooth pointer tilt damping
      group.rotation.y += (targetRot.y - group.rotation.y) * Math.min(1, dt * 3.5);
      group.rotation.x += (targetRot.x - group.rotation.x) * Math.min(1, dt * 3.5);

      renderer.render(scene, camera);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    // Always draw at least one crisp initial frame
    renderer.render(scene, camera);
    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);

      baseIco.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] opacity-85"
    />
  );
}
