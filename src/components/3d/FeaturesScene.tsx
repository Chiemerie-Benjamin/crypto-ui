import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Box, Torus, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Floating blockchain cube chain
function BlockchainChain() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  const cubePositions: [number, number, number][] = [
    [-2, 0, 0],
    [0, 0, 0],
    [2, 0, 0],
  ];

  return (
    <group ref={groupRef}>
      {cubePositions.map((pos, i) => (
        <Float key={i} speed={1 + i * 0.5} rotationIntensity={0.5} floatIntensity={1}>
          <Box position={pos} args={[0.6, 0.6, 0.6]}>
            <meshStandardMaterial
              color="#00ffff"
              transparent
              opacity={0.3}
              roughness={0.1}
              metalness={0.9}
            />
          </Box>
          <lineSegments position={pos}>
            <edgesGeometry args={[new THREE.BoxGeometry(0.6, 0.6, 0.6)]} />
            <lineBasicMaterial color="#00ffff" />
          </lineSegments>
        </Float>
      ))}
      {/* Connecting lines */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={4}
            array={new Float32Array([-2, 0, 0, -1, 0, 0, 1, 0, 0, 2, 0, 0])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#a855f7" transparent opacity={0.5} />
      </line>
    </group>
  );
}

// Animated token symbol
function TokenSymbol({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[0.5, 0.15, 32, 64]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

export default function FeaturesScene() {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-60">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#00ffff" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#a855f7" />
        
        <BlockchainChain />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
          <Sphere args={[0.8, 64, 64]} position={[-3, 1.5, -2]}>
            <MeshDistortMaterial
              color="#a855f7"
              distort={0.3}
              speed={2}
              roughness={0.2}
              metalness={0.8}
            />
          </Sphere>
        </Float>
        
        <TokenSymbol position={[3, -1.5, -1]} color="#00ffff" />
        <TokenSymbol position={[-3, -1, -2]} color="#a855f7" />
      </Canvas>
    </div>
  );
}
