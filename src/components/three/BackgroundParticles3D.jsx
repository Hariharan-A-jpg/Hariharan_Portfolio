import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../../context/themeContext';

// Deterministic pseudo-random number for stable render purity
function pseudoRandom(seed) {
  const x = Math.sin(seed * 9999.123) * 10000;
  return x - Math.floor(x);
}

function ParticleField({ count = 55, isDark }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const primaryColor = isDark ? new THREE.Color('#84a93c') : new THREE.Color('#6366f1');
    const secondaryColor = isDark ? new THREE.Color('#556b2f') : new THREE.Color('#0ea5e9');

    for (let i = 0; i < count; i++) {
      const r1 = pseudoRandom(i + 1);
      const r2 = pseudoRandom(i + 101);
      const r3 = pseudoRandom(i + 201);
      const r4 = pseudoRandom(i + 301);

      pos[i * 3] = (r1 - 0.5) * 22;
      pos[i * 3 + 1] = (r2 - 0.5) * 16;
      pos[i * 3 + 2] = (r3 - 0.5) * 10;

      const mixed = primaryColor.clone().lerp(secondaryColor, r4);
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return [pos, col];
  }, [count, isDark]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.03;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.15) * 0.08;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isDark ? 0.08 : 0.07}
        vertexColors
        transparent
        opacity={isDark ? 0.6 : 0.35}
        sizeAttenuation
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

class ThreeErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    console.warn('Three.js background disabled:', error);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function BackgroundParticles3D() {
  const { isDark } = useTheme();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ opacity: isDark ? 0.85 : 0.65 }}
    >
      <ThreeErrorBoundary>
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 10], fov: 60 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
            style={{ pointerEvents: 'none' }}
          >
            <ParticleField count={60} isDark={isDark} />
          </Canvas>
        </Suspense>
      </ThreeErrorBoundary>
    </div>
  );
}
