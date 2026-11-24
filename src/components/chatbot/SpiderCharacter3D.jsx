import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * 3D Original Spider-Themed Superhero Character Mesh
 * Reactive to AI states: 'idle' | 'listening' | 'thinking' | 'speaking' | 'success' | 'error'
 */
function SpiderHeroMesh({ state = 'idle', isInteractive = true }) {
  const groupRef = useRef();
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  const [blink, setBlink] = useState(false);

  // Periodic random blinking in idle state
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 140);
    }, 3500 + Math.random() * 2000);
    return () => clearInterval(blinkInterval);
  }, []);

  useFrame((sceneState) => {
    const t = sceneState.clock.getElapsedTime();
    const pointer = sceneState.pointer;

    // Head orientation tracks cursor smoothly
    if (headRef.current && isInteractive) {
      const targetRotY = pointer.x * 0.55;
      const targetRotX = -pointer.y * 0.35;
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetRotY, 0.08);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetRotX, 0.08);
    }

    // State-specific procedural animations
    if (groupRef.current) {
      if (state === 'thinking') {
        // Subtle curious head tilt
        if (headRef.current) headRef.current.rotation.z = Math.sin(t * 2) * 0.12;
      } else if (state === 'speaking') {
        // Rhythmic head nodding during speech
        if (headRef.current) {
          headRef.current.position.y = 0.85 + Math.sin(t * 8) * 0.03;
          headRef.current.rotation.z = Math.sin(t * 3) * 0.04;
        }
        if (leftArmRef.current) leftArmRef.current.rotation.z = 0.3 + Math.sin(t * 6) * 0.15;
      } else if (state === 'listening') {
        if (headRef.current) {
          headRef.current.rotation.x = -0.15;
          headRef.current.rotation.z = 0.08;
        }
      } else {
        // Reset tilt in idle
        if (headRef.current) headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0, 0.05);
      }
    }

    // Dynamic eye lens expression based on state & blink
    if (leftEyeRef.current && rightEyeRef.current) {
      let eyeScaleY = 1.0;
      let eyeScaleX = 1.0;

      if (blink) {
        eyeScaleY = 0.1;
      } else if (state === 'listening') {
        eyeScaleY = 1.25;
        eyeScaleX = 1.15;
      } else if (state === 'thinking') {
        leftEyeRef.current.scale.set(1.1, 0.7, 1);
        rightEyeRef.current.scale.set(0.9, 1.2, 1);
        return;
      } else if (state === 'success') {
        eyeScaleY = 0.65;
        eyeScaleX = 1.1;
      } else if (state === 'error') {
        eyeScaleY = 0.7;
        eyeScaleX = 0.85;
      }

      leftEyeRef.current.scale.set(eyeScaleX, eyeScaleY, 1);
      rightEyeRef.current.scale.set(eyeScaleX, eyeScaleY, 1);
    }
  });

  // Superhero Suit Color Palette
  const suitRed = '#dc2626'; // Vibrant heroic crimson
  const suitBlue = '#1d4ed8'; // Deep cobalt hero blue
  const suitBlack = '#0f172a'; // Web border / lens border
  const lensWhite = '#f8fafc'; // Crisp reflective eye lenses
  const emblemGold = '#38bdf8'; // Glowing tech emblem accent

  return (
    <group ref={groupRef} position={[0, -0.4, 0]} scale={1.15}>
      <Float speed={2.5} rotationIntensity={0.2} floatIntensity={0.5}>
        
        {/* ================= HERO HEAD ================= */}
        <group ref={headRef} position={[0, 0.85, 0]}>
          {/* Crimson Mask Cranium */}
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.55, 32, 32]} />
            <meshStandardMaterial
              color={suitRed}
              roughness={0.35}
              metalness={0.15}
            />
          </mesh>

          {/* Stylized Web Contour Rings on Mask */}
          <mesh position={[0, 0, 0]} scale={[1.002, 1.002, 1.002]}>
            <sphereGeometry args={[0.55, 16, 16]} />
            <meshBasicMaterial
              wireframe
              color={suitBlack}
              transparent
              opacity={0.22}
            />
          </mesh>

          {/* Center Mask Seam */}
          <mesh position={[0, 0, 0.54]}>
            <boxGeometry args={[0.02, 0.9, 0.02]} />
            <meshBasicMaterial color={suitBlack} transparent opacity={0.35} />
          </mesh>

          {/* ----- LEFT EYE (EXPRESSIVE LENS) ----- */}
          <group position={[-0.2, 0.08, 0.44]} rotation={[0.05, -0.25, 0.12]}>
            {/* Black Rim Border */}
            <mesh>
              <coneGeometry args={[0.18, 0.06, 3]} />
              <meshBasicMaterial color={suitBlack} />
            </mesh>
            {/* White Lens Interior */}
            <mesh ref={leftEyeRef} position={[0, 0, 0.02]}>
              <coneGeometry args={[0.15, 0.05, 3]} />
              <meshStandardMaterial
                color={lensWhite}
                emissive={lensWhite}
                emissiveIntensity={0.4}
                roughness={0.1}
              />
            </mesh>
          </group>

          {/* ----- RIGHT EYE (EXPRESSIVE LENS) ----- */}
          <group position={[0.2, 0.08, 0.44]} rotation={[0.05, 0.25, -0.12]}>
            {/* Black Rim Border */}
            <mesh>
              <coneGeometry args={[0.18, 0.06, 3]} />
              <meshBasicMaterial color={suitBlack} />
            </mesh>
            {/* White Lens Interior */}
            <mesh ref={rightEyeRef} position={[0, 0, 0.02]}>
              <coneGeometry args={[0.15, 0.05, 3]} />
              <meshStandardMaterial
                color={lensWhite}
                emissive={lensWhite}
                emissiveIntensity={0.4}
                roughness={0.1}
              />
            </mesh>
          </group>
        </group>

        {/* ================= TORSO & CHEST ================= */}
        <group position={[0, 0.1, 0]}>
          {/* Main Upper Torso (Heroic Crimson) */}
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.42, 0.32, 0.55, 32]} />
            <meshStandardMaterial
              color={suitRed}
              roughness={0.4}
              metalness={0.2}
            />
          </mesh>

          {/* Lateral Torso Panels (Cobalt Blue Flanks) */}
          <mesh position={[-0.26, 0.2, 0]} rotation={[0, 0, 0.15]}>
            <boxGeometry args={[0.15, 0.52, 0.32]} />
            <meshStandardMaterial
              color={suitBlue}
              roughness={0.4}
              metalness={0.25}
            />
          </mesh>
          <mesh position={[0.26, 0.2, 0]} rotation={[0, 0, -0.15]}>
            <boxGeometry args={[0.15, 0.52, 0.32]} />
            <meshStandardMaterial
              color={suitBlue}
              roughness={0.4}
              metalness={0.25}
            />
          </mesh>

          {/* Chest Spider Emblem (Stylized Geometric Tech Glyph) */}
          <group position={[0, 0.26, 0.24]}>
            {/* Central diamond core */}
            <mesh rotation={[0, 0, Math.PI / 4]} scale={0.07}>
              <boxGeometry />
              <meshStandardMaterial
                color={emblemGold}
                emissive={emblemGold}
                emissiveIntensity={0.7}
              />
            </mesh>
            {/* Spider Legs Chevron Outlines */}
            <mesh position={[0.07, 0.05, 0]} rotation={[0, 0, 0.5]} scale={[0.1, 0.015, 0.01]}>
              <boxGeometry />
              <meshBasicMaterial color={suitBlack} />
            </mesh>
            <mesh position={[-0.07, 0.05, 0]} rotation={[0, 0, -0.5]} scale={[0.1, 0.015, 0.01]}>
              <boxGeometry />
              <meshBasicMaterial color={suitBlack} />
            </mesh>
            <mesh position={[0.08, -0.05, 0]} rotation={[0, 0, -0.5]} scale={[0.12, 0.015, 0.01]}>
              <boxGeometry />
              <meshBasicMaterial color={suitBlack} />
            </mesh>
            <mesh position={[-0.08, -0.05, 0]} rotation={[0, 0, 0.5]} scale={[0.12, 0.015, 0.01]}>
              <boxGeometry />
              <meshBasicMaterial color={suitBlack} />
            </mesh>
          </group>

          {/* Waist & Utility Band */}
          <mesh position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.33, 0.34, 0.12, 32]} />
            <meshStandardMaterial color={suitBlue} roughness={0.3} />
          </mesh>
        </group>

        {/* ================= ARMS & SHOULDERS ================= */}
        {/* Left Shoulder & Arm */}
        <group ref={leftArmRef} position={[-0.45, 0.35, 0]}>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color={suitRed} />
          </mesh>
          <mesh position={[-0.08, -0.22, 0]} rotation={[0, 0, 0.18]}>
            <capsuleGeometry args={[0.1, 0.28, 8, 16]} />
            <meshStandardMaterial color={suitBlue} />
          </mesh>
          {/* Crimson Gauntlet Forearm */}
          <mesh position={[-0.14, -0.44, 0.05]}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial color={suitRed} />
          </mesh>
        </group>

        {/* Right Shoulder & Arm */}
        <group ref={rightArmRef} position={[0.45, 0.35, 0]}>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color={suitRed} />
          </mesh>
          <mesh position={[0.08, -0.22, 0]} rotation={[0, 0, -0.18]}>
            <capsuleGeometry args={[0.1, 0.28, 8, 16]} />
            <meshStandardMaterial color={suitBlue} />
          </mesh>
          {/* Crimson Gauntlet Forearm */}
          <mesh position={[0.14, -0.44, 0.05]}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial color={suitRed} />
          </mesh>
        </group>

        {/* ================= FLOATING TECH ORBITAL RING ================= */}
        <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[0.85, 0.015, 16, 64]} />
          <meshBasicMaterial
            color={emblemGold}
            transparent
            opacity={state === 'thinking' || state === 'speaking' ? 0.75 : 0.35}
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
    console.warn('Spider 3D Canvas error:', error);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-rose-500/20 to-blue-500/20 rounded-full text-2xl select-none">
          🕷️
        </div>
      );
    }
    return this.props.children;
  }
}

export default function SpiderCharacter3D({
  state = 'idle',
  className = '',
  isInteractive = true,
  cameraZ = 3.2,
}) {
  return (
    <div className={`relative w-full h-full select-none ${className}`}>
      <ThreeErrorBoundary>
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center bg-rose-500/10 rounded-full animate-pulse">
              <span className="text-xl">🕷️</span>
            </div>
          }
        >
          <Canvas
            camera={{ position: [0, 0.2, cameraZ], fov: 42 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
            style={{ width: '100%', height: '100%' }}
          >
            <ambientLight intensity={1.1} />
            <directionalLight position={[3, 5, 4]} intensity={1.5} />
            <pointLight position={[-3, 2, -2]} color="#38bdf8" intensity={1.2} />
            <pointLight position={[2, -2, 2]} color="#f43f5e" intensity={0.8} />
            <SpiderHeroMesh state={state} isInteractive={isInteractive} />
          </Canvas>
        </Suspense>
      </ThreeErrorBoundary>
    </div>
  );
}
