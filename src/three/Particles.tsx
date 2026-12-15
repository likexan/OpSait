/**
 * Atmospheric particle field — a sparse shell of drifting points
 * around the artifact. Additive blending, no textures required.
 */

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { heroState } from './state';

const COUNT = 1400;

export function Particles() {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      // Spherical shell distribution, biased outward.
      const r = 2.6 + Math.random() * 4.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#cfd8de',
        size: 0.022,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    [],
  );

  useFrame((_state, delta) => {
    const p = pointsRef.current;
    if (!p) return;

    // Slow orbital drift + scroll-linked fade.
    p.rotation.y += delta * 0.03;
    p.rotation.x += delta * 0.012;

    const mat = p.material as THREE.PointsMaterial;
    mat.opacity = Math.max(0, 0.55 - heroState.progress * 0.4);
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}