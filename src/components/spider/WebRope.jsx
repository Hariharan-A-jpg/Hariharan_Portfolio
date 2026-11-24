import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

const SEGMENT_COUNT = 18;
const INITIAL_ROPE_POSITIONS = new Float32Array((SEGMENT_COUNT + 1) * 3);

export default function WebRope({ handPos, anchor, progress, isAttached, visible }) {
  const lineRef = useRef();

  useFrame(() => {
    if (!lineRef.current || !visible || progress <= 0) return;

    // Calculate effective end point based on shooting progress
    const targetAnchor = new THREE.Vector3().lerpVectors(handPos, anchor, Math.min(1, progress));

    // Calculate curved web trajectory with subtle catenary sag
    const p0 = handPos;
    const p2 = targetAnchor;
    const p1 = new THREE.Vector3().lerpVectors(p0, p2, 0.5);

    const length = p0.distanceTo(p2);
    const sagAmount = Math.max(0.1, 0.45 - (isAttached ? 0.25 : 0));
    p1.y -= (length * 0.05) * sagAmount;
    p1.z += 0.15;

    const attr = lineRef.current.geometry.attributes.position;
    const pos = attr.array;
    for (let i = 0; i <= SEGMENT_COUNT; i++) {
      const t = i / SEGMENT_COUNT;
      const invT = 1 - t;
      const x = invT * invT * p0.x + 2 * invT * t * p1.x + t * t * p2.x;
      const y = invT * invT * p0.y + 2 * invT * t * p1.y + t * t * p2.y;
      const z = invT * invT * p0.z + 2 * invT * t * p1.z + t * t * p2.z;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
    }

    attr.needsUpdate = true;
  });

  if (!visible || progress <= 0) return null;

  return (
    <group>
      <line ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[INITIAL_ROPE_POSITIONS, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#ffffff"
          linewidth={2}
          transparent
          opacity={0.88}
        />
      </line>

      {isAttached && (
        <mesh position={[anchor.x, anchor.y, anchor.z]}>
          <sphereGeometry args={[0.12, 12, 8]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.7} />
        </mesh>
      )}

      <mesh position={[handPos.x, handPos.y, handPos.z]}>
        <sphereGeometry args={[0.08, 10, 8]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
      </mesh>
    </group>
  );
}
