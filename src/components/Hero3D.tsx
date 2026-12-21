"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type Hero3DVariant =
  | "globe"
  | "prism"
  | "octahedron"
  | "torus"
  | "helix"
  | "cube";

interface Hero3DProps {
  variant?: Hero3DVariant;
  light?: boolean;
}

export function Hero3D({ variant = "globe", light = false }: Hero3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4.4;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const wireColor = light ? 0x60a5fa : 0x1d4ed8;
    const pointColor = light ? 0xe2e8f0 : 0x0a1628;
    const accentColor = light ? 0x93c5fd : 0x2563eb;

    if (variant === "globe") {
      const ico = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.35, 2),
        new THREE.MeshBasicMaterial({ color: wireColor, wireframe: true, transparent: true, opacity: 0.25 })
      );
      group.add(ico);

      const count = 420;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const phi = Math.acos(-1 + (2 * i) / count);
        const theta = Math.sqrt(count * Math.PI) * phi;
        const r = 1.48;
        pos[i * 3] = r * Math.cos(theta) * Math.sin(phi);
        pos[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
        pos[i * 3 + 2] = r * Math.cos(phi);
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      group.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: pointColor, size: 0.045, transparent: true, opacity: 0.85 })));

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.85, 0.014, 16, 100),
        new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.5 })
      );
      ring.rotation.x = Math.PI / 2.6;
      ring.rotation.y = Math.PI / 6;
      group.add(ring);
    } else if (variant === "prism") {
      const cone = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 1.35, 2.2, 6, 3),
        new THREE.MeshBasicMaterial({ color: wireColor, wireframe: true, transparent: true, opacity: 0.45 })
      );
      group.add(cone);
      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(1.6, 0.015, 16, 90),
        new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.6 })
      );
      ring1.rotation.x = Math.PI / 3;
      group.add(ring1);
    } else if (variant === "octahedron") {
      const outer = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.5, 1),
        new THREE.MeshBasicMaterial({ color: wireColor, wireframe: true, transparent: true, opacity: 0.35 })
      );
      const inner = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.85, 0),
        new THREE.MeshBasicMaterial({ color: accentColor, wireframe: true, transparent: true, opacity: 0.7 })
      );
      group.add(outer, inner);
    } else if (variant === "torus") {
      const knot = new THREE.Mesh(
        new THREE.TorusKnotGeometry(1.05, 0.32, 96, 16),
        new THREE.MeshBasicMaterial({ color: wireColor, wireframe: true, transparent: true, opacity: 0.38 })
      );
      group.add(knot);
    } else if (variant === "helix") {
      const count = 240;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const t = (i / count) * Math.PI * 6;
        const strand = i % 2 === 0 ? 1 : -1;
        pos[i * 3] = Math.cos(t) * 1.1 * strand;
        pos[i * 3 + 1] = (i / count - 0.5) * 2.8;
        pos[i * 3 + 2] = Math.sin(t) * 1.1 * strand;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      group.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: accentColor, size: 0.065, transparent: true, opacity: 0.9 })));
    } else if (variant === "cube") {
      const box1 = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 1.8, 1.8, 3, 3, 3),
        new THREE.MeshBasicMaterial({ color: wireColor, wireframe: true, transparent: true, opacity: 0.35 })
      );
      const box2 = new THREE.Mesh(
        new THREE.BoxGeometry(1.0, 1.0, 1.0, 2, 2, 2),
        new THREE.MeshBasicMaterial({ color: accentColor, wireframe: true, transparent: true, opacity: 0.75 })
      );
      box2.rotation.set(0.5, 0.5, 0);
      group.add(box1, box2);
    }

    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.7;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.7;
    };
    window.addEventListener("mousemove", onMouseMove);

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      group.rotation.y += 0.004;
      group.rotation.x += (mouseY - group.rotation.x) * 0.05;
      group.rotation.z += (mouseX - group.rotation.z) * 0.03;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant, light]);

  return (
    <div
      ref={containerRef}
      className="h-[280px] w-full sm:h-[360px] lg:h-[420px]"
      aria-hidden="true"
    />
  );
}
