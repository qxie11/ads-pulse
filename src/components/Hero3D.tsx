"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type Hero3DVariant =
  | "globe"
  | "prism"
  | "octahedron"
  | "torus"
  | "helix"
  | "cube"
  | "network";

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
    camera.position.z = 5.8;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.scale.setScalar(0.88);
    scene.add(group);

    const wireColor = light ? 0x60a5fa : 0x1d4ed8;
    const pointColor = light ? 0xe2e8f0 : 0x0a1628;
    const accentColor = light ? 0x93c5fd : 0x2563eb;

    if (variant === "globe") {
      // Global 35+ markets sphere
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
      // Services: 5-stage acquisition & conversion funnel
      const radii = [1.45, 1.18, 0.92, 0.68, 0.44];
      radii.forEach((r, idx) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r, 0.035, 12, 64),
          new THREE.MeshBasicMaterial({
            color: idx === 4 ? accentColor : wireColor,
            wireframe: idx < 3,
            transparent: true,
            opacity: 0.35 + idx * 0.14,
          })
        );
        ring.rotation.x = Math.PI / 2.2;
        ring.position.y = 1.0 - idx * 0.5;
        group.add(ring);
      });
    } else if (variant === "octahedron") {
      // About: Core + 4 orbiting EU legal entities (DE, PL, CZ, IT)
      const core = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.95, 1),
        new THREE.MeshBasicMaterial({ color: wireColor, wireframe: true, transparent: true, opacity: 0.45 })
      );
      group.add(core);
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const node = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.24, 0),
          new THREE.MeshBasicMaterial({ color: accentColor, wireframe: true, transparent: true, opacity: 0.85 })
        );
        node.position.set(Math.cos(angle) * 1.65, Math.sin(angle) * 0.45, Math.sin(angle) * 1.65);
        group.add(node);
      }
    } else if (variant === "torus") {
      // Markets: 5 interconnected regional hubs (EU, CIS, LATAM, SEA, MENA)
      const hubs = [
        [0, 0.9, 0],
        [-1.3, 0.2, 0.6],
        [1.3, 0.2, 0.6],
        [-0.8, -0.9, -0.6],
        [0.8, -0.9, -0.6],
      ];
      hubs.forEach(([x, y, z]) => {
        const sphere = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.26, 1),
          new THREE.MeshBasicMaterial({ color: accentColor, wireframe: true, transparent: true, opacity: 0.85 })
        );
        sphere.position.set(x, y, z);
        group.add(sphere);
      });
      const linePoints: THREE.Vector3[] = [];
      for (let i = 0; i < hubs.length; i++) {
        for (let j = i + 1; j < hubs.length; j++) {
          linePoints.push(new THREE.Vector3(...hubs[i]), new THREE.Vector3(...hubs[j]));
        }
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
      group.add(
        new THREE.LineSegments(
          lineGeo,
          new THREE.LineBasicMaterial({ color: wireColor, transparent: true, opacity: 0.45 })
        )
      );
    } else if (variant === "helix") {
      // Cases: 3D ascending performance & ROAS growth bars
      const heights = [0.6, 0.95, 1.35, 1.75, 2.2];
      heights.forEach((h, idx) => {
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, h, 0.32),
          new THREE.MeshBasicMaterial({
            color: idx === heights.length - 1 ? accentColor : wireColor,
            wireframe: true,
            transparent: true,
            opacity: 0.4 + idx * 0.12,
          })
        );
        bar.position.set((idx - 2) * 0.55, h / 2 - 1.1, 0);
        group.add(bar);
      });
    } else if (variant === "cube") {
      // Contact: Precision 3D wireframe crystal beacon
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.15, 0),
        new THREE.MeshBasicMaterial({ color: wireColor, wireframe: true, transparent: true, opacity: 0.45 })
      );
      crystal.scale.set(1, 1.35, 1);
      group.add(crystal);

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.45, 0),
        new THREE.MeshBasicMaterial({ color: accentColor, wireframe: true, transparent: true, opacity: 0.85 })
      );
      group.add(core);

      const orbit = new THREE.Mesh(
        new THREE.TorusGeometry(1.55, 0.014, 12, 80),
        new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.45 })
      );
      orbit.rotation.x = Math.PI / 2.2;
      group.add(orbit);
    } else if (variant === "network") {
      // Blog: 3D knowledge matrix of floating wireframe planes & data nodes
      for (let i = 0; i < 5; i++) {
        const plane = new THREE.Mesh(
          new THREE.BoxGeometry(1.3, 0.85, 0.04),
          new THREE.MeshBasicMaterial({
            color: i % 2 === 0 ? accentColor : wireColor,
            wireframe: true,
            transparent: true,
            opacity: 0.55,
          })
        );
        const angle = (i / 5) * Math.PI * 2;
        plane.position.set(Math.cos(angle) * 1.15, (i - 2) * 0.35, Math.sin(angle) * 1.15);
        plane.rotation.y = -angle;
        group.add(plane);
      }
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
