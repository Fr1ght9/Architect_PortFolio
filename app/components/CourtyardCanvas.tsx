"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, MeshWobbleMaterial } from "@react-three/drei";
import * as THREE from "three";

function CourtyardScene() {
  const roofRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    // subtle animation on roof for life
    if (roofRef.current) roofRef.current.rotation.y += delta * 0.05;
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={0.8} />

      {/* Ground / courtyard */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#c9b29b" />
      </mesh>

      {/* Central pavilion / simple form inspired by traditional structures */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <boxGeometry args={[3, 1.8, 3]} />
        <meshStandardMaterial color="#b76e3a" metalness={0.1} roughness={0.7} />
      </mesh>

      {/* Low parapet walls around courtyard */}
      <mesh position={[0, 0.35, -4.5]}>
        <boxGeometry args={[9, 0.7, 0.4]} />
        <meshStandardMaterial color="#8b5e3c" />
      </mesh>
      <mesh position={[0, 0.35, 4.5]}> 
        <boxGeometry args={[9, 0.7, 0.4]} />
        <meshStandardMaterial color="#8b5e3c" />
      </mesh>
      <mesh position={[-4.5, 0.35, 0]}>
        <boxGeometry args={[0.4, 0.7, 9]} />
        <meshStandardMaterial color="#8b5e3c" />
      </mesh>
      <mesh position={[4.5, 0.35, 0]}>
        <boxGeometry args={[0.4, 0.7, 9]} />
        <meshStandardMaterial color="#8b5e3c" />
      </mesh>

      {/* Stylized roof rotating */}
      <mesh ref={roofRef} position={[0, 2.2, 0]}> 
        <cylinderGeometry args={[1.9, 2.2, 0.6, 6]} />
        <meshStandardMaterial color="#73421f" metalness={0.05} roughness={0.9} />
      </mesh>
    </>
  );
}

export default function CourtyardCanvas({ className }: { className?: string }) {
  return (
    <div className={className ?? "w-full h-96 rounded-md overflow-hidden"}>
      <Canvas shadows camera={{ position: [6, 6, 6], fov: 45 }}>
        <PerspectiveCamera makeDefault position={[6, 6, 6]} fov={45} />
        <OrbitControls enablePan={true} enableZoom={true} maxDistance={20} minDistance={3} />
        <CourtyardScene />
      </Canvas>
    </div>
  );
}
