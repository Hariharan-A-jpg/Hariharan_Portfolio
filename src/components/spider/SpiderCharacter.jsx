import React, { forwardRef } from 'react';

// Original stylized spider-themed superhero character built procedurally with Three.js geometries
const SpiderCharacter = forwardRef(function SpiderCharacter(
  { isSwinging },
  ref
) {
  // Suit materials (Red & Royal Navy Blue with subtle metallic sheen)
  const redSuitMaterial = (
    <meshStandardMaterial
      color="#dc2626"
      roughness={0.3}
      metalness={0.25}
      emissive="#7f1d1d"
      emissiveIntensity={0.15}
    />
  );

  const blueSuitMaterial = (
    <meshStandardMaterial
      color="#1e3a8a"
      roughness={0.35}
      metalness={0.2}
    />
  );

  const eyeLensMaterial = (
    <meshStandardMaterial
      color="#ffffff"
      roughness={0.1}
      metalness={0.8}
      emissive="#e0f2fe"
      emissiveIntensity={0.6}
    />
  );

  const blackTrimMaterial = (
    <meshStandardMaterial
      color="#0f172a"
      roughness={0.5}
      metalness={0.3}
    />
  );

  return (
    <group ref={ref} scale={0.85}>
      {/* ================= TORSO & CHEST ================= */}
      <group position={[0, 0, 0]}>
        {/* Main Chest (Red) */}
        <mesh position={[0, 0.35, 0]}>
          <boxGeometry args={[0.9, 0.75, 0.55]} />
          {redSuitMaterial}
        </mesh>

        {/* Lower Torso / Waist (Navy Blue) */}
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[0.75, 0.45, 0.48]} />
          {blueSuitMaterial}
        </mesh>

        {/* Side Blue Suit Panels */}
        <mesh position={[-0.42, 0.3, 0]}>
          <boxGeometry args={[0.12, 0.65, 0.45]} />
          {blueSuitMaterial}
        </mesh>
        <mesh position={[0.42, 0.3, 0]}>
          <boxGeometry args={[0.12, 0.65, 0.45]} />
          {blueSuitMaterial}
        </mesh>

        {/* Chest Spider Emblem Geometric Motif */}
        <mesh position={[0, 0.38, 0.3]}>
          <octahedronGeometry args={[0.14, 0]} />
          {blackTrimMaterial}
        </mesh>
        <mesh position={[0, 0.48, 0.3]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.04, 0.22, 0.02]} />
          {blackTrimMaterial}
        </mesh>
        <mesh position={[0, 0.48, 0.3]} rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[0.04, 0.22, 0.02]} />
          {blackTrimMaterial}
        </mesh>
      </group>

      {/* ================= HEAD & MASK ================= */}
      <group position={[0, 1.05, 0.05]} rotation={[0.15, 0, 0]}>
        {/* Base Mask Head */}
        <mesh>
          <sphereGeometry args={[0.44, 24, 20]} />
          {redSuitMaterial}
        </mesh>

        {/* Left Stylized Lens / Eye */}
        <group position={[-0.17, 0.05, 0.36]} rotation={[0.1, -0.22, 0.28]}>
          <mesh>
            <boxGeometry args={[0.22, 0.14, 0.04]} />
            {blackTrimMaterial}
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <boxGeometry args={[0.18, 0.1, 0.03]} />
            {eyeLensMaterial}
          </mesh>
        </group>

        {/* Right Stylized Lens / Eye */}
        <group position={[0.17, 0.05, 0.36]} rotation={[0.1, 0.22, -0.28]}>
          <mesh>
            <boxGeometry args={[0.22, 0.14, 0.04]} />
            {blackTrimMaterial}
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <boxGeometry args={[0.18, 0.1, 0.03]} />
            {eyeLensMaterial}
          </mesh>
        </group>
      </group>

      {/* ================= RIGHT ARM (WEB-SHOOTING / HOLDING ARM) ================= */}
      <group position={[0.55, 0.6, 0.1]}>
        <mesh>
          <sphereGeometry args={[0.18, 16, 12]} />
          {redSuitMaterial}
        </mesh>

        <group rotation={[-0.8, 0.2, 0.7]}>
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.13, 0.15, 0.5, 12]} />
            {blueSuitMaterial}
          </mesh>

          <group position={[0, 0.55, 0]} rotation={[-0.4, 0, 0]}>
            <mesh position={[0, 0.25, 0]}>
              <cylinderGeometry args={[0.14, 0.13, 0.45, 12]} />
              {redSuitMaterial}
            </mesh>
            <mesh position={[0, 0.52, 0]}>
              <boxGeometry args={[0.16, 0.16, 0.14]} />
              {redSuitMaterial}
            </mesh>
            <mesh position={[0, 0.35, 0.12]}>
              <boxGeometry args={[0.08, 0.08, 0.06]} />
              {blackTrimMaterial}
            </mesh>
          </group>
        </group>
      </group>

      {/* ================= LEFT ARM (AERODYNAMIC TRAILING ARM) ================= */}
      <group position={[-0.55, 0.55, 0]}>
        <mesh>
          <sphereGeometry args={[0.17, 16, 12]} />
          {redSuitMaterial}
        </mesh>

        <group rotation={[0.6, -0.3, -0.5]}>
          <mesh position={[0, -0.28, 0]}>
            <cylinderGeometry args={[0.14, 0.13, 0.48, 12]} />
            {blueSuitMaterial}
          </mesh>

          <group position={[0, -0.5, 0]} rotation={[0.4, 0, 0]}>
            <mesh position={[0, -0.22, 0]}>
              <cylinderGeometry args={[0.13, 0.12, 0.42, 12]} />
              {redSuitMaterial}
            </mesh>
            <mesh position={[0, -0.45, 0]}>
              <boxGeometry args={[0.14, 0.14, 0.12]} />
              {redSuitMaterial}
            </mesh>
          </group>
        </group>
      </group>

      {/* ================= LEGS (DYNAMIC SUPERHERO SWING POSE) ================= */}
      <group position={[-0.26, -0.35, 0]}>
        <group rotation={isSwinging ? [-0.65, 0.2, -0.2] : [-0.3, 0, 0]}>
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.17, 0.14, 0.6, 12]} />
            {blueSuitMaterial}
          </mesh>

          <group position={[0, -0.65, 0]} rotation={[1.1, 0, 0]}>
            <mesh position={[0, -0.32, 0]}>
              <cylinderGeometry args={[0.14, 0.12, 0.55, 12]} />
              {redSuitMaterial}
            </mesh>
            <mesh position={[0, -0.62, 0.1]}>
              <boxGeometry args={[0.16, 0.14, 0.32]} />
              {redSuitMaterial}
            </mesh>
          </group>
        </group>
      </group>

      <group position={[0.26, -0.35, 0]}>
        <group rotation={isSwinging ? [0.4, -0.15, 0.15] : [0.2, 0, 0]}>
          <mesh position={[0, -0.38, 0]}>
            <cylinderGeometry args={[0.17, 0.14, 0.65, 12]} />
            {blueSuitMaterial}
          </mesh>

          <group position={[0, -0.7, 0]} rotation={[0.3, 0, 0]}>
            <mesh position={[0, -0.35, 0]}>
              <cylinderGeometry args={[0.14, 0.12, 0.6, 12]} />
              {redSuitMaterial}
            </mesh>
            <mesh position={[0, -0.68, 0.12]}>
              <boxGeometry args={[0.16, 0.14, 0.34]} />
              {redSuitMaterial}
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
});

export default SpiderCharacter;
