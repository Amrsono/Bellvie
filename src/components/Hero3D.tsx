"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { motion } from "framer-motion";

function CyberGrid() {
  return (
    <gridHelper args={[50, 50, "#00d4ff", "#12121a"]} position={[0, -2, 0]} />
  );
}

function FloatingSpheres() {
  const spheres = useMemo(() => {
    return new Array(5).fill(0).map(() => ({
      position: [
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 10,
      ] as [number, number, number],
      scale: Math.random() * 0.5 + 0.2,
    }));
  }, []);

  return (
    <>
      {spheres.map((s, i) => (
        <Float key={i} speed={2} rotationIntensity={2} floatIntensity={2}>
          <Sphere args={[s.scale, 32, 32]} position={s.position}>
            <MeshDistortMaterial
              color={i % 2 === 0 ? "#00d4ff" : "#b300ff"}
              envMapIntensity={1}
              clearcoat={1}
              clearcoatRoughness={0.1}
              metalness={0.8}
              roughness={0.2}
              distort={0.4}
              speed={2}
            />
          </Sphere>
        </Float>
      ))}
    </>
  );
}

export function Hero3D() {
  return (
    <div className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 2, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} color="#00d4ff" />
          <directionalLight position={[-10, 10, -5]} intensity={1} color="#ff00ff" />
          
          <FloatingSpheres />
          <CyberGrid />
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 3}
          />
          <Environment preset="city" />
        </Canvas>
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block px-4 py-1 rounded-full glass mb-6 text-sm font-bold text-neon-blue uppercase tracking-wider">
            Sheikh Zayed Ground-Up Hotel Hub
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-lg text-white">
            Build Your <span className="text-gradient">Boutique Hotel</span>
          </h1>
          <p className="text-lg md:text-2xl text-foreground/80 max-w-2xl mx-auto mb-10">
            From land acquisition & NUCA permits to ground-up construction and Airbnb hospitality in Egypt.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 pointer-events-auto">
            <Link href="/project-plan" className="px-8 py-4 bg-neon-blue text-obsidian rounded-xl font-bold text-lg hover-lift neon-glow-blue transition-all text-center">
              Launch Dashboard
            </Link>
            <Link href="/ai-search" className="px-8 py-4 glass text-white rounded-xl font-bold text-lg hover-lift transition-all hover:bg-white/10 text-center">
              AI Adviser
            </Link>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center pointer-events-none"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-[2px] h-12 gradient-cyber rounded-full opacity-50"></div>
      </motion.div>
    </div>
  );
}
