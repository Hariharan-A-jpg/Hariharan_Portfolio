import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../../context/themeContext';

function TechGeometry({ isDark }) {
  const groupRef = useRef();
  const ringRef = useRef();
  const polyRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.x = t * 0.25;
      ringRef.current.rotation.y = t * 0.35;
    }
    if (polyRef.current) {
      polyRef.current.rotation.y = -t * 0.3;
      polyRef.current.rotation.z = Math.sin(t * 0.5) * 0.2;
    }
    if (groupRef.current) {
      const mouseX = state.pointer.x * 0.4;
      const mouseY = state.pointer.y * 0.4;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouseX, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouseY, 0.05);
    }
  });

  const primaryWire = isDark ? '#84a93c' : '#5540FF';
  const secondaryWire = isDark ? '#a3c460' : '#22B8FF';

  return (
    <group ref={groupRef}>
      {/* Central Core: Floating Icosahedron Wireframe */}
      <Float speed={2.5} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh ref={polyRef}>
          <icosahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial
            wireframe
            color={primaryWire}
            emissive={primaryWire}
            emissiveIntensity={isDark ? 0.35 : 0.2}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </Float>

      {/* Orbiting Ring */}
      <mesh ref={ringRef} scale={1.25}>
        <torusGeometry args={[2.0, 0.015, 16, 64]} />
        <meshBasicMaterial
          color={secondaryWire}
          transparent
          opacity={isDark ? 0.6 : 0.45}
        />
      </mesh>

      {/* Satellite Floating Cubes */}
      <Float speed={3} rotationIntensity={1.5} floatIntensity={1.8}>
        <mesh position={[2.4, 1.2, -0.5]} scale={0.28}>
          <boxGeometry />
          <meshStandardMaterial
            wireframe
            color={secondaryWire}
            emissive={secondaryWire}
            emissiveIntensity={0.25}
          />
        </mesh>
      </Float>

      <Float speed={2} rotationIntensity={1.2} floatIntensity={1.4}>
        <mesh position={[-2.2, -1.4, 0.4]} scale={0.22}>
          <octahedronGeometry />
          <meshStandardMaterial
            wireframe
            color={primaryWire}
            emissive={primaryWire}
            emissiveIntensity={0.25}
          />
        </mesh>
      </Float>
    </group>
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
    console.warn('Hero 3D Canvas error:', error);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function Hero3DCanvas({ className = '' }) {
  const { isDark } = useTheme();

  return (
    <div className={`relative w-full h-full pointer-events-none select-none ${className}`}>
      <ThreeErrorBoundary>
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 5.5], fov: 45 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true }}
            style={{ width: '100%', height: '100%' }}
          >
            <ambientLight intensity={isDark ? 0.6 : 0.8} />
            <directionalLight position={[5, 5, 5]} intensity={isDark ? 0.8 : 1.2} />
            <pointLight position={[-4, -3, -2]} color={isDark ? '#84a93c' : '#22B8FF'} intensity={0.5} />
            <TechGeometry isDark={isDark} />
          </Canvas>
        </Suspense>
      </ThreeErrorBoundary>
    </div>
  );
}
