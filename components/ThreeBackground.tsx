
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, PerspectiveCamera, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedSphere = () => {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.1;
    meshRef.current.rotation.y = time * 0.15;
  });

  return (
    <Float speed={4} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#00ffff"
          speed={2}
          distort={0.4}
          radius={1}
          wireframe
          opacity={0.3}
          transparent
        />
      </mesh>
    </Float>
  );
};

const ConnectionLines = () => {
  const points = Array.from({ length: 50 }, () => ({
    pos: new THREE.Vector3(
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20
    ),
    id: Math.random()
  }));

  return (
    <group>
      {points.map((p, i) => (
        <mesh key={p.id} position={p.pos}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#00ffcc" opacity={0.5} transparent />
        </mesh>
      ))}
    </group>
  );
};

const ThreeBackground: React.FC = () => {
  return (
    <div className="h-full w-full">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ffcc" />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <AnimatedSphere />
        <ConnectionLines />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
