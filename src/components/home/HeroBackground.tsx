"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function DataPointCloud() {
  const ref = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 750;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const blue = new THREE.Color("#38bdf8");
    const green = new THREE.Color("#34d399");
    const gold = new THREE.Color("#eab308");

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5;

      const r = Math.random();
      const c = r < 0.15 ? gold : r < 0.45 ? green : blue;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.018;
    ref.current.position.x = pointer.x * 0.2;
    ref.current.position.y = pointer.y * 0.12;
  });

  return (
    <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.042}
        sizeAttenuation
        depthWrite={false}
        opacity={0.75}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

/** ML neural graph — bright deep yellow / gold edges */
function NeuralEdges() {
  const ref = useRef<THREE.LineSegments>(null);

  const geometry = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    const nodeCount = 28;

    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const r = 2.2 + Math.random() * 2.2;
      nodes.push(
        new THREE.Vector3(
          Math.cos(angle) * r,
          (Math.random() - 0.5) * 2.5,
          (Math.random() - 0.5) * 1.2
        )
      );
    }

    const points: THREE.Vector3[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 3.2) {
          points.push(nodes[i], nodes[j]);
        }
      }
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.012 + pointer.x * 0.05;
    ref.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.3) * 0.03;
    const mat = ref.current.material as THREE.LineBasicMaterial;
    mat.opacity = 0.35 + Math.sin(clock.getElapsedTime() * 0.8) * 0.12;
  });

  return (
    <lineSegments ref={ref} geometry={geometry}>
      <lineBasicMaterial color="#eab308" transparent opacity={0.45} />
    </lineSegments>
  );
}

/** Yellow node dots on neural graph */
function NeuralNodes() {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const nodes: number[] = [];
    const nodeCount = 28;
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const r = 2.2 + Math.random() * 2.2;
      nodes.push(
        Math.cos(angle) * r,
        (Math.random() - 0.5) * 2.5,
        (Math.random() - 0.5) * 1.2
      );
    }
    return new Float32Array(nodes);
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.012 + pointer.x * 0.05;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#fbbf24"
        size={0.06}
        sizeAttenuation
        depthWrite={false}
        opacity={0.9}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%", background: "transparent" }}
      >
        <NeuralEdges />
        <NeuralNodes />
        <DataPointCloud />
      </Canvas>

      <div className="absolute inset-0 grid-pattern opacity-35 animate-grid-pulse" />
      <div className="absolute inset-0 axis-lines opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/15 to-background/80" />
      <div className="hero-text-shield absolute inset-0" />
    </div>
  );
}
