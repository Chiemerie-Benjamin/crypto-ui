import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Icosahedron, Stars, Box, Line, Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

// Floating Crypto Coin
function CryptoCoin({ position, color, symbol }: { position: [number, number, number]; color: string; symbol: string }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={meshRef} position={position}>
        {/* Coin body */}
        <mesh>
          <cylinderGeometry args={[0.8, 0.8, 0.1, 32]} />
          <meshStandardMaterial
            color={color}
            roughness={0.2}
            metalness={0.9}
            emissive={color}
            emissiveIntensity={0.3}
          />
        </mesh>
        {/* Coin rim glow */}
        <mesh>
          <torusGeometry args={[0.8, 0.05, 16, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.8}
            transparent
            opacity={0.8}
          />
        </mesh>
      </group>
    </Float>
  );
}

// Blockchain Cube with glowing edges
function BlockchainCube({ position, delay = 0 }: { position: [number, number, number]; delay?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const edgesRef = useRef<THREE.LineSegments>(null);
  
  useFrame((state) => {
    const time = state.clock.elapsedTime + delay;
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.3;
      meshRef.current.rotation.y = time * 0.4;
      meshRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.5;
    }
    if (edgesRef.current) {
      edgesRef.current.rotation.x = time * 0.3;
      edgesRef.current.rotation.y = time * 0.4;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <group position={position}>
        <Box ref={meshRef} args={[0.8, 0.8, 0.8]}>
          <meshStandardMaterial
            color="#00ffff"
            transparent
            opacity={0.1}
            roughness={0.1}
            metalness={0.9}
          />
        </Box>
        <lineSegments ref={edgesRef}>
          <edgesGeometry args={[new THREE.BoxGeometry(0.8, 0.8, 0.8)]} />
          <lineBasicMaterial color="#00ffff" transparent opacity={0.8} />
        </lineSegments>
      </group>
    </Float>
  );
}

// Network Connection Lines
function NetworkConnections() {
  const groupRef = useRef<THREE.Group>(null);
  
  const nodes = useMemo(() => {
    const points: [number, number, number][] = [];
    for (let i = 0; i < 12; i++) {
      points.push([
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10 - 5,
      ]);
    }
    return points;
  }, []);

  const connections = useMemo(() => {
    const lines: Array<[[number, number, number], [number, number, number]]> = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = Math.sqrt(
          Math.pow(nodes[i][0] - nodes[j][0], 2) +
          Math.pow(nodes[i][1] - nodes[j][1], 2) +
          Math.pow(nodes[i][2] - nodes[j][2], 2)
        );
        if (dist < 8) {
          lines.push([nodes[i], nodes[j]]);
        }
      }
    }
    return lines;
  }, [nodes]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Nodes */}
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
      {/* Connections */}
      {connections.map((line, i) => (
        <Line
          key={i}
          points={line}
          color="#a855f7"
          lineWidth={1}
          transparent
          opacity={0.3}
        />
      ))}
    </group>
  );
}

// Animated Data Particles flowing
function DataParticles() {
  const count = 100;
  const meshRef = useRef<THREE.Points>(null);
  
  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
      vel[i * 3] = (Math.random() - 0.5) * 0.02;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }
    return [pos, vel];
  }, []);

  useFrame(() => {
    if (meshRef.current) {
      const posAttr = meshRef.current.geometry.attributes.position;
      for (let i = 0; i < count; i++) {
        posAttr.array[i * 3] += velocities[i * 3];
        posAttr.array[i * 3 + 1] += velocities[i * 3 + 1];
        posAttr.array[i * 3 + 2] += velocities[i * 3 + 2];
        
        // Wrap around
        if (Math.abs(posAttr.array[i * 3]) > 15) velocities[i * 3] *= -1;
        if (Math.abs(posAttr.array[i * 3 + 1]) > 10) velocities[i * 3 + 1] *= -1;
        if (Math.abs(posAttr.array[i * 3 + 2]) > 7.5) velocities[i * 3 + 2] *= -1;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#00ffff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function AnimatedSphere({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 64, 64]} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
}

function AnimatedTorus({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
      <Torus ref={meshRef} args={[1.2, 0.4, 32, 64]} position={position}>
        <meshStandardMaterial
          color={color}
          roughness={0.1}
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </Torus>
    </Float>
  );
}

function AnimatedIcosahedron({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.4;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={1} rotationIntensity={1.5} floatIntensity={1.5}>
      <Icosahedron ref={meshRef} args={[0.8, 1]} position={position}>
        <meshStandardMaterial
          color={color}
          wireframe
          roughness={0.1}
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.5}
        />
      </Icosahedron>
    </Float>
  );
}

// Glowing Ring Portal
function GlowingPortal({ position }: { position: [number, number, number] }) {
  const ringRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.2;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
    }
  });

  return (
    <Float speed={0.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position}>
        <Torus ref={ringRef} args={[2, 0.1, 32, 100]}>
          <meshStandardMaterial
            color="#00ffff"
            emissive="#00ffff"
            emissiveIntensity={1}
            transparent
            opacity={0.8}
          />
        </Torus>
        <Torus args={[2, 0.05, 32, 100]} rotation={[0, 0, Math.PI / 4]}>
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={1}
            transparent
            opacity={0.6}
          />
        </Torus>
      </group>
    </Float>
  );
}

export default function CryptoScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00ffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#a855f7" />
        <spotLight
          position={[0, 15, 0]}
          angle={0.4}
          penumbra={1}
          intensity={1.5}
          color="#00ffff"
        />
        
        {/* Crypto Coins */}
        <CryptoCoin position={[-5, 2, -3]} color="#F7931A" symbol="₿" />
        <CryptoCoin position={[5, -1, -4]} color="#627EEA" symbol="Ξ" />
        <CryptoCoin position={[3, 3, -5]} color="#00FFA3" symbol="◎" />
        
        {/* Blockchain Cubes */}
        <BlockchainCube position={[-4, -2, -2]} delay={0} />
        <BlockchainCube position={[4, 1, -3]} delay={1} />
        <BlockchainCube position={[0, -3, -4]} delay={2} />
        
        {/* Original shapes */}
        <AnimatedSphere position={[-3, 1, -2]} color="#00ffff" speed={0.8} />
        <AnimatedSphere position={[4, -1, -3]} color="#a855f7" speed={1.2} />
        <AnimatedTorus position={[2, 2, -4]} color="#00ffff" />
        <AnimatedIcosahedron position={[-2, -2, -2]} color="#a855f7" />
        
        {/* Network visualization */}
        <NetworkConnections />
        
        {/* Data particles */}
        <DataParticles />
        
        {/* Glowing portal */}
        <GlowingPortal position={[0, 0, -8]} />
        
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
}
