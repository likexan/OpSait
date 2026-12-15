/**
 * The computational artifact — an instanced field of thin metallic
 * plates arranged along a torus-knot lattice around an emissive core.
 *
 * Two instanced meshes share one geometry but differ in material
 * (roughness / tint) so the surface reads as machined, not uniform.
 */

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { heroState } from './state';

const PLATE_COUNT = 720;
const CORE_RADIUS = 1.35;

/** Deterministic PRNG so the sculpture is identical on every load. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function Sculpture() {
  const group = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  // One shared plate geometry: thin, slightly bevelled slab.
  const plateGeometry = useMemo(
    () => new THREE.BoxGeometry(0.42, 0.16, 0.05),
    [],
  );

  // Instance transforms computed once from the torus-knot lattice.
  const { matricesA, matricesB } = useMemo(() => {
    const rand = mulberry32(20261215);
    const dummy = new THREE.Object3D();
    const matsA: THREE.Matrix4[] = [];
    const matsB: THREE.Matrix4[] = [];

    // Torus knot (p=2, q=3) — the spine of the artifact.
    for (let i = 0; i < PLATE_COUNT; i++) {
      const t = (i / PLATE_COUNT) * Math.PI * 2;
      const p = 2;
      const q = 3;

      // Knot curve point
      const cx = Math.cos(p * t) + 0.5 * Math.cos(q * t);
      const cy = Math.sin(p * t) + 0.5 * Math.sin(q * t);
      const cz = 0.5 * Math.sin(q * t);

      // Tangent (numerical derivative) for orientation
      const eps = 0.001;
      const tx = Math.cos(p * (t + eps)) - Math.cos(p * (t - eps));
      const ty = Math.sin(p * (t + eps)) - Math.sin(p * (t - eps));
      const tz = 0.5 * (Math.sin(q * (t + eps)) - Math.sin(q * (t - eps)));
      const tangent = new THREE.Vector3(tx, ty, tz).normalize();

      // Radial offset from the knot axis — plates fan outward in layers.
      const layer = i % 4;
      const radial = CORE_RADIUS + 0.55 + layer * 0.28 + rand() * 0.18;
      const angle = Math.atan2(cy, cx) + (rand() - 0.5) * 0.35;

      dummy.position.set(
        Math.cos(angle) * radial * 0.62,
        cy * radial * 0.42,
        cz * radial * 0.62,
      );

      // Orient: plate faces outward from the core, tangent-aligned roll.
      const look = new THREE.Vector3(dummy.position.x, dummy.position.y, dummy.position.z);
      dummy.lookAt(look.multiplyScalar(2));
      dummy.rotateZ(tangent.z * 0.6 + rand() * Math.PI);

      // Slight scale variation per plate.
      const s = 0.75 + rand() * 0.5;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();

      (i % 2 === 0 ? matsA : matsB).push(dummy.matrix.clone());
    }

    return { matricesA: matsA, matricesB: matsB };
  }, []);

  // Materials — graphite metal with cool environment reflections.
  const materialA = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#2a2d33',
        metalness: 0.95,
        roughness: 0.34,
        envMapIntensity: 1.1,
      }),
    [],
  );

  const materialB = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1c1e24',
        metalness: 0.9,
        roughness: 0.52,
        envMapIntensity: 0.8,
      }),
    [],
  );

  const coreMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#cfd8de',
        emissive: '#9fb4c7',
        emissiveIntensity: 1.05,
        metalness: 0.2,
        roughness: 0.3,
      }),
    [],
  );

  const wireMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#cfd8de',
        transparent: true,
        opacity: 0.16,
        wireframe: true,
      }),
    [],
  );

  // Fill instance matrices once, on first mount of each mesh.
  const fillMatrices = (mesh: THREE.InstancedMesh | null, mats: THREE.Matrix4[]) => {
    if (!mesh) return;
    mats.forEach((mat, i) => mesh.setMatrixAt(i, mat));
    mesh.instanceMatrix.needsUpdate = true;
  };

  const onMeshARef = (m: THREE.InstancedMesh | null) => fillMatrices(m, matricesA);
  const onMeshBRef = (m: THREE.InstancedMesh | null) => fillMatrices(m, matricesB);

  useFrame((_state, delta) => {
    const g = group.current;
    if (!g) return;

    // Slow ambient rotation + pointer-driven tilt (damped).
    g.rotation.y += delta * 0.12;
    g.rotation.x = THREE.MathUtils.lerp(
      g.rotation.x,
      heroState.smoothPointerY * 0.35,
      Math.min(1, delta * 4),
    );
    g.rotation.z = THREE.MathUtils.lerp(
      g.rotation.z,
      -heroState.smoothPointerX * 0.28,
      Math.min(1, delta * 4),
    );

    // Scroll progress: the artifact drifts and scales as you leave it.
    const p = heroState.progress;
    g.position.y = THREE.MathUtils.lerp(g.position.y, -p * 1.6, Math.min(1, delta * 3));
    const s = 1 + p * 0.25;
    g.scale.setScalar(s);

    // Core counter-rotation and subtle pulse.
    if (coreRef.current) {
      coreRef.current.rotation.x -= delta * 0.4;
      coreRef.current.rotation.y += delta * 0.25;
      const pulse = 1 + Math.sin(_state.clock.elapsedTime * 1.4) * 0.03;
      coreRef.current.scale.setScalar(pulse);
    }

    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.18;
      wireRef.current.rotation.z -= delta * 0.12;
    }
  });

  return (
    <group ref={group}>
      {/* Emissive core */}
      <mesh ref={coreRef} material={coreMaterial}>
        <icosahedronGeometry args={[CORE_RADIUS, 1]} />
      </mesh>

      {/* Wireframe shell around the core */}
      <mesh ref={wireRef} material={wireMaterial}>
        <icosahedronGeometry args={[CORE_RADIUS * 1.28, 1]} />
      </mesh>

      {/* Instanced plate field — two materials for surface variation */}
      <instancedMesh ref={onMeshARef} args={[plateGeometry, materialA, PLATE_COUNT / 2]} />
      <instancedMesh ref={onMeshBRef} args={[plateGeometry, materialB, PLATE_COUNT / 2]} />

      {/* Central point light — makes plates near the core glow */}
      <pointLight color="#9fb4c7" intensity={1.3} distance={6} decay={2} />
    </group>
  );
}