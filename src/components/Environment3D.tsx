"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { 
  Sparkles, 
  Float, 
  Text,
  MeshTransmissionMaterial
} from "@react-three/drei";
import { EffectComposer, Bloom, Noise } from "@react-three/postprocessing";
import { useRef, useState } from "react";
import * as THREE from "three";
import { useRouter } from "next/navigation";

const portals = [
  { id: "ai-awakening", name: "AI Awakening", color: "#00D6FF", path: "/ai-awakening", position: [0, 2.5, -2] },
  { id: "neural-network", name: "Neural Network Chamber", color: "#7A5CFF", path: "/neural-network", position: [-3, 1.2, -1] },
  { id: "embeddings", name: "Embedding Galaxy", color: "#00D6FF", path: "/embeddings", position: [3, 1.2, -1] },
  { id: "hallucinations", name: "Hallucination Zone", color: "#FF0055", path: "/hallucinations", position: [-4, 0, 1] },
  { id: "predictions", name: "Prediction Reactor", color: "#0050FF", path: "/predictions", position: [4, 0, 1] },
  { id: "memory", name: "AI Memory Archive", color: "#7A5CFF", path: "/memory", position: [-2, -1.2, 2] },
  { id: "exit", name: "Exit Portal", color: "#FFFFFF", path: "/exit", position: [2, -1.2, 2] },
];

function Portal({ data }: { data: typeof portals[0] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const router = useRouter();

  useFrame(() => {
    if (meshRef.current) {
      // Subtle rotation
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.z += 0.002;
      
      // Pulse scale on hover
      const targetScale = hovered ? 1.2 : 1.0;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2} position={data.position as [number, number, number]}>
      <group
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={() => {
          document.body.style.cursor = 'auto';
          router.push(data.path);
        }}
      >
        <mesh ref={meshRef}>
          <octahedronGeometry args={[0.6, 2]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={2}
            chromaticAberration={1}
            anisotropy={0.3}
            distortion={hovered ? 0.5 : 0.1}
            distortionScale={0.3}
            temporalDistortion={0.1}
            color={hovered ? data.color : "#ffffff"}
            emissive={data.color}
            emissiveIntensity={hovered ? 2 : 0.5}
          />
        </mesh>
        
        {/* Core Glow */}
        <mesh>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial color={data.color} />
        </mesh>

        <Text
          position={[0, -1, 0]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
          fillOpacity={hovered ? 1 : 0.6}
        >
          {data.name}
        </Text>
      </group>
    </Float>
  );
}

function PortalsGroup() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (!groupRef.current) return;
    
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    
    // When scroll is 0, portals are below the screen (y = -15)
    // As we scroll down, they rise to y = 0
    const progress = Math.min(scrollProgress * 1.5, 1);
    const targetY = THREE.MathUtils.lerp(-15, 0, progress);
    
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);
  });

  return (
    <group ref={groupRef} position={[0, -15, 0]}>
      {portals.map((portal) => (
        <Portal key={portal.id} data={portal} />
      ))}
    </group>
  );
}

function CameraRig() {
  useFrame((state) => {
    // Slow cinematic camera drift based on time and slight mouse influence
    const t = state.clock.getElapsedTime();
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, Math.sin(t * 0.1) * 1 + state.pointer.x * 0.5, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, Math.cos(t * 0.1) * 0.5 + state.pointer.y * 0.5, 0.05);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Environment3D() {
  return (
    <div className="fixed inset-0 z-10 w-full h-full bg-[#050505]">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={['#050505']} />
        <fog attach="fog" args={['#050505', 5, 20]} />
        
        <ambientLight intensity={0.2} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#00D6FF" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#7A5CFF" />

        {/* Floating Particles */}
        <Sparkles count={300} scale={15} size={2} speed={0.2} opacity={0.3} color="#00D6FF" />
        <Sparkles count={200} scale={15} size={3} speed={0.1} opacity={0.2} color="#7A5CFF" />

        <PortalsGroup />

        <CameraRig />

        <EffectComposer>
          <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={2.5} mipmapBlur />
          <Noise opacity={0.03} />
        </EffectComposer>

        {/* Removed OrbitControls so the CameraRig manages movement natively, making it feel cinematic */}
      </Canvas>
    </div>
  );
}
