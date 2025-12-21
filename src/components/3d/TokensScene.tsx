import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Cylinder, Sphere, Box, Torus } from '@react-three/drei';
import * as THREE from 'three';

// Animated bar chart
function BarChart() {
  const barsRef = useRef<THREE.Group>(null);
  
  const bars = [
    { height: 1.5, color: '#00ffff', x: -1.5 },
    { height: 2.2, color: '#a855f7', x: -0.5 },
    { height: 1.8, color: '#00ffff', x: 0.5 },
    { height: 2.5, color: '#a855f7', x: 1.5 },
  ];
  
  useFrame((state) => {
    if (barsRef.current) {
      barsRef.current.children.forEach((bar, i) => {
        const originalHeight = bars[i].height;
        const mesh = bar as THREE.Mesh;
        const newHeight = originalHeight + Math.sin(state.clock.elapsedTime * 2 + i) * 0.3;
        mesh.scale.y = newHeight / originalHeight;
        mesh.position.y = newHeight / 2 - 1;
      });
    }
  });

  return (
    <group ref={barsRef} position={[0, 0, 0]}>
      {bars.map((bar, i) => (
        <Box key={i} args={[0.6, bar.height, 0.6]} position={[bar.x, bar.height / 2 - 1, 0]}>
          <meshStandardMaterial
            color={bar.color}
            emissive={bar.color}
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </Box>
      ))}
    </group>
  );
}

// Orbiting coins
function OrbitingCoins() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {[0, Math.PI * 0.66, Math.PI * 1.33].map((angle, i) => (
        <group key={i} rotation={[0, angle, 0]}>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <group position={[3, 0, 0]}>
              <Cylinder args={[0.4, 0.4, 0.1, 32]}>
                <meshStandardMaterial
                  color={i % 2 === 0 ? '#F7931A' : '#627EEA'}
                  emissive={i % 2 === 0 ? '#F7931A' : '#627EEA'}
                  emissiveIntensity={0.3}
                  metalness={0.9}
                  roughness={0.1}
                />
              </Cylinder>
            </group>
          </Float>
        </group>
      ))}
    </group>
  );
}

export default function TokensScene() {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-50">
      <Canvas camera={{ position: [0, 2, 8], fov: 50 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#00ffff" />
        <pointLight position={[-5, -5, 5]} intensity={0.5} color="#a855f7" />
        
        <BarChart />
        <OrbitingCoins />
        
        <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
          <Torus args={[2.5, 0.05, 16, 100]} position={[0, 0, -2]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial
              color="#00ffff"
              emissive="#00ffff"
              emissiveIntensity={0.5}
              transparent
              opacity={0.3}
            />
          </Torus>
        </Float>
      </Canvas>
    </div>
  );
}
