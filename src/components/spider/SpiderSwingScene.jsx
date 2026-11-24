import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SwingPhysicsEngine, SWING_STATES } from './SwingPhysics';
import SpiderCharacter from './SpiderCharacter';

const SEGMENT_COUNT = 20;
const INITIAL_LINE_POSITIONS = new Float32Array((SEGMENT_COUNT + 1) * 3);

export default function SpiderSwingScene({
  isTriggered,
  onSwingComplete,
}) {
  const physicsRef = useRef(new SwingPhysicsEngine());
  const charRef = useRef();
  const lineRef = useRef();
  const anchorMeshRef = useRef();
  const nozzleSparkRef = useRef();
  const sceneActiveRef = useRef(false);

  // Trigger swing when isTriggered becomes true
  useEffect(() => {
    if (isTriggered && physicsRef.current.state === SWING_STATES.IDLE) {
      physicsRef.current.startSwing();
      sceneActiveRef.current = true;
      if (charRef.current) {
        charRef.current.visible = true;
      }
    }
  }, [isTriggered]);

  useFrame((state, delta) => {
    const physics = physicsRef.current;
    
    // When completely idle, skip all calculations to save CPU/GPU
    if (physics.state === SWING_STATES.IDLE) {
      if (sceneActiveRef.current) {
        sceneActiveRef.current = false;
        if (charRef.current) charRef.current.visible = false;
        if (lineRef.current) lineRef.current.visible = false;
        if (anchorMeshRef.current) anchorMeshRef.current.visible = false;
        if (nozzleSparkRef.current) nozzleSparkRef.current.visible = false;
        if (onSwingComplete) onSwingComplete();
      }
      return;
    }

    // Step physics calculations forward
    physics.update(delta);

    // Direct Three.js Object3D updates (Zero React re-render overhead!)
    if (charRef.current) {
      charRef.current.position.copy(physics.characterPos);
      charRef.current.rotation.copy(physics.characterRot);
      charRef.current.visible = true;
    }

    // Update Web Strand
    const isWebVisible =
      physics.state === SWING_STATES.SHOOTING ||
      physics.state === SWING_STATES.SWINGING;

    if (lineRef.current) {
      if (isWebVisible && physics.webProgress > 0) {
        lineRef.current.visible = true;
        const handPos = physics.getWebHandPosition();
        const anchor = physics.anchor;
        const targetAnchor = new THREE.Vector3().lerpVectors(handPos, anchor, Math.min(1, physics.webProgress));

        // Arc curve with dynamic tension sag
        const p0 = handPos;
        const p2 = targetAnchor;
        const p1 = new THREE.Vector3().lerpVectors(p0, p2, 0.5);
        const sagAmount = physics.isWebAttached ? 0.2 : 0.45;
        p1.y -= p0.distanceTo(p2) * 0.045 * sagAmount;
        p1.z += 0.12;

        const posAttr = lineRef.current.geometry.attributes.position;
        const posArray = posAttr.array;
        for (let i = 0; i <= SEGMENT_COUNT; i++) {
          const t = i / SEGMENT_COUNT;
          const invT = 1 - t;
          const x = invT * invT * p0.x + 2 * invT * t * p1.x + t * t * p2.x;
          const y = invT * invT * p0.y + 2 * invT * t * p1.y + t * t * p2.y;
          const z = invT * invT * p0.z + 2 * invT * t * p1.z + t * t * p2.z;

          posArray[i * 3] = x;
          posArray[i * 3 + 1] = y;
          posArray[i * 3 + 2] = z;
        }

        posAttr.needsUpdate = true;

        // Nozzle spark
        if (nozzleSparkRef.current) {
          nozzleSparkRef.current.position.copy(handPos);
          nozzleSparkRef.current.visible = true;
        }

        // Anchor Glint
        if (anchorMeshRef.current) {
          anchorMeshRef.current.position.copy(anchor);
          anchorMeshRef.current.visible = physics.isWebAttached;
        }
      } else {
        lineRef.current.visible = false;
        if (anchorMeshRef.current) anchorMeshRef.current.visible = false;
        if (nozzleSparkRef.current) nozzleSparkRef.current.visible = false;
      }
    }
  });

  return (
    <group>
      {/* Cinematic Superhero Action Lighting */}
      <ambientLight intensity={1.2} />
      <directionalLight position={[10, 15, 10]} intensity={2.0} />
      <directionalLight position={[-10, 8, -5]} intensity={0.9} color="#38bdf8" />
      <pointLight position={[0, 4, 3]} intensity={0.7} color="#ffffff" />

      {/* Spider-Themed Mascot 3D Character */}
      <SpiderCharacter ref={charRef} isSwinging={true} />

      {/* Dynamic 3D Web Strand */}
      <line ref={lineRef} visible={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[INITIAL_LINE_POSITIONS, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#ffffff"
          linewidth={2}
          transparent
          opacity={0.9}
        />
      </line>

      {/* Anchor Point Attachment Node */}
      <mesh ref={anchorMeshRef} visible={false}>
        <sphereGeometry args={[0.14, 12, 8]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.8} />
      </mesh>

      {/* Hand Web-Shooter Sparkle */}
      <mesh ref={nozzleSparkRef} visible={false}>
        <sphereGeometry args={[0.09, 10, 8]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
    </group>
  );
}
