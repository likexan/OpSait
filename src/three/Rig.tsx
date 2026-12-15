/**
 * Camera rig — pointer parallax + scroll-scrubbed dolly.
 * Reads the shared heroState singleton; writes nothing to React state.
 */

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { heroState, damp } from './state';

const BASE_POSITION = new THREE.Vector3(0, 0.4, 7.2);

export function Rig() {
  const camera = useThree((s) => s.camera);
  const baseRef = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    // Smooth pointer (damped toward target).
    heroState.smoothPointerX = damp(
      heroState.smoothPointerX,
      heroState.pointerX,
      4.2,
      delta,
    );
    heroState.smoothPointerY = damp(
      heroState.smoothPointerY,
      heroState.pointerY,
      4.2,
      delta,
    );

    // Scroll progress drives a dolly-out + slight descent.
    const p = heroState.progress;
    baseRef.current.copy(BASE_POSITION);
    camera.position.z = BASE_POSITION.z + p * 3.4;
    camera.position.y = BASE_POSITION.y - p * 1.2;

    // Pointer parallax — subtle, never nauseating.
    camera.position.x = damp(
      camera.position.x,
      heroState.smoothPointerX * 0.55,
      3.5,
      delta,
    );
    camera.lookAt(0, -p * 0.6, 0);

    // Slight FOV shift with scroll for a cinematic pull-back feel.
    const cam = camera as THREE.PerspectiveCamera;
    if (cam.isPerspectiveCamera) {
      cam.fov = 42 + p * 8;
      cam.updateProjectionMatrix();
    }
  });

  return null;
}