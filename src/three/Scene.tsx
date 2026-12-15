/**
 * Hero 3D scene — lazy-loaded entry point.
 *
 * Performance gates:
 *  - Postprocessing (bloom + vignette) only on capable desktop hardware.
 *  - DPR capped per device class.
 *  - Render loop pauses when the hero leaves the viewport or the tab hides.
 */

import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { DEVICE, maxDpr } from '../lib/device';
import { heroState } from './state';
import { Environment } from './Environment';
import { Sculpture } from './Sculpture';
import { Particles } from './Particles';
import { Rig } from './Rig';

interface SceneProps {
  /** Ref to the canvas wrapper — used for IntersectionObserver gating. */
  onReady?: () => void;
}

export default function Scene({ onReady }: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Pause rendering when offscreen or tab hidden — saves GPU entirely.
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        heroState.active = entry.isIntersecting;
        setPaused(!entry.isIntersecting || document.hidden);
      },
      { threshold: 0.05 },
    );
    observer.observe(containerRef.current);

    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  const usePost = !DEVICE.isMobile && !DEVICE.isLowEnd;

  return (
    <div ref={containerRef} style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        camera={{ fov: 42, near: 0.1, far: 60, position: [0, 0.4, 7.2] }}
        dpr={[1, maxDpr()]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          gl.setClearColor('#070708', 1);
        }}
        frameloop={paused ? 'never' : 'always'}
      >
        <Suspense fallback={null}>
          <Environment />

          {/* Cinematic three-point lighting */}
          <ambientLight intensity={0.12} color="#c9d4de" />
          <directionalLight
            position={[6, 8, 5]}
            intensity={2.4}
            color="#fff4e6"
          />
          <directionalLight
            position={[-5, -3, -4]}
            intensity={0.7}
            color="#9fb0c0"
          />

          {/* Offset so the artifact clears the left-anchored typography */}
          <group position={DEVICE.isMobile ? [0.8, -1.7, 0] : [1.7, 0.25, 0]}>
            <Sculpture />
          </group>
          <Particles />
          <Rig />

          {usePost && (
            <EffectComposer>
              <Bloom
                luminanceThreshold={1.15}
                luminanceSmoothing={0.3}
                intensity={0.85}
                mipmapBlur
              />
              <Vignette eskil={false} offset={0.22} darkness={0.72} />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}