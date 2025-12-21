import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Box, Sphere, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// Robot body parts with walking animation
function RobotBody({ isWalking }: { isWalking: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (groupRef.current) {
      // Subtle floating
      groupRef.current.position.y = Math.sin(time * 2) * 0.05;
      groupRef.current.rotation.y = Math.sin(time * 0.5) * 0.1;
    }
    
    if (isWalking) {
      // Walking animation
      if (leftLegRef.current) {
        leftLegRef.current.rotation.x = Math.sin(time * 8) * 0.5;
      }
      if (rightLegRef.current) {
        rightLegRef.current.rotation.x = -Math.sin(time * 8) * 0.5;
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = -Math.sin(time * 8) * 0.3;
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = Math.sin(time * 8) * 0.3;
      }
    }
  });

  return (
    <group ref={groupRef} scale={0.4}>
      {/* Head */}
      <group position={[0, 1.8, 0]}>
        <Box args={[0.8, 0.8, 0.8]}>
          <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.2} />
        </Box>
        {/* Eyes */}
        <Sphere args={[0.12]} position={[-0.2, 0.1, 0.4]}>
          <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={2} />
        </Sphere>
        <Sphere args={[0.12]} position={[0.2, 0.1, 0.4]}>
          <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={2} />
        </Sphere>
        {/* Antenna */}
        <Cylinder args={[0.03, 0.03, 0.4]} position={[0, 0.6, 0]}>
          <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={1} />
        </Cylinder>
        <Sphere args={[0.08]} position={[0, 0.85, 0]}>
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={2} />
        </Sphere>
      </group>
      
      {/* Body */}
      <Box args={[1, 1.2, 0.6]} position={[0, 0.8, 0]}>
        <meshStandardMaterial color="#16213e" metalness={0.8} roughness={0.3} />
      </Box>
      {/* Chest light */}
      <Box args={[0.4, 0.2, 0.1]} position={[0, 1, 0.35]}>
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={1.5} />
      </Box>
      
      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.7, 0.9, 0]}>
        <Cylinder args={[0.12, 0.1, 0.8]} rotation={[0, 0, -0.3]}>
          <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.2} />
        </Cylinder>
        <Sphere args={[0.15]} position={[-0.25, -0.35, 0]}>
          <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.5} />
        </Sphere>
      </group>
      
      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.7, 0.9, 0]}>
        <Cylinder args={[0.12, 0.1, 0.8]} rotation={[0, 0, 0.3]}>
          <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.2} />
        </Cylinder>
        <Sphere args={[0.15]} position={[0.25, -0.35, 0]}>
          <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.5} />
        </Sphere>
      </group>
      
      {/* Left Leg */}
      <group ref={leftLegRef} position={[-0.25, 0, 0]}>
        <Cylinder args={[0.15, 0.12, 0.6]} position={[0, -0.1, 0]}>
          <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.2} />
        </Cylinder>
        <Box args={[0.2, 0.1, 0.3]} position={[0, -0.45, 0.05]}>
          <meshStandardMaterial color="#16213e" metalness={0.8} roughness={0.3} />
        </Box>
      </group>
      
      {/* Right Leg */}
      <group ref={rightLegRef} position={[0.25, 0, 0]}>
        <Cylinder args={[0.15, 0.12, 0.6]} position={[0, -0.1, 0]}>
          <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.2} />
        </Cylinder>
        <Box args={[0.2, 0.1, 0.3]} position={[0, -0.45, 0.05]}>
          <meshStandardMaterial color="#16213e" metalness={0.8} roughness={0.3} />
        </Box>
      </group>
    </group>
  );
}

function Robot3D({ isWalking }: { isWalking: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0.5, 3], fov: 50 }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00ffff" />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#a855f7" />
      <RobotBody isWalking={isWalking} />
    </Canvas>
  );
}

interface RobotGuideProps {
  currentSection: number;
  sections: string[];
}

export default function RobotGuide({ currentSection, sections }: RobotGuideProps) {
  const [isWalking, setIsWalking] = useState(false);
  const [showMessage, setShowMessage] = useState(true);
  const prevSection = useRef(currentSection);
  
  const messages = [
    "Welcome to NEXUS! Let me guide you through the future of DeFi.",
    "Check out these powerful features that set us apart!",
    "Explore our top tokens and start trading today.",
    "Ready to join? Connect your wallet and start trading!",
  ];

  useEffect(() => {
    if (prevSection.current !== currentSection) {
      setIsWalking(true);
      setShowMessage(false);
      
      setTimeout(() => {
        setIsWalking(false);
        setShowMessage(true);
      }, 1500);
      
      prevSection.current = currentSection;
    }
  }, [currentSection]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2, duration: 0.8 }}
      className="fixed right-4 bottom-4 z-50 hidden lg:block"
    >
      <div className="relative">
        {/* Robot */}
        <motion.div
          animate={{
            x: isWalking ? [0, 10, 0] : 0,
          }}
          transition={{ duration: 0.3, repeat: isWalking ? Infinity : 0 }}
          className="w-32 h-40"
        >
          <Robot3D isWalking={isWalking} />
        </motion.div>
        
        {/* Speech bubble */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-full right-0 mb-2 w-64"
            >
              <div className="glass-card p-4 relative">
                <p className="text-sm text-foreground leading-relaxed">
                  {messages[currentSection] || messages[0]}
                </p>
                {/* Bubble tail */}
                <div className="absolute -bottom-2 right-8 w-4 h-4 bg-glass/30 border border-glass-border/50 transform rotate-45" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Section indicator */}
        <div className="flex gap-1 justify-center mt-2">
          {sections.map((_, index) => (
            <motion.div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSection ? 'bg-primary w-4' : 'bg-muted'
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
