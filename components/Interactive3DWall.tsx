"use client";

import { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Image as DreiImage, ScrollControls, useScroll } from "@react-three/drei";
import * as THREE from "three";
import { galleryImages } from "@/data/gallery";

function ImageWallItems() {
  const group = useRef<THREE.Group>(null);
  const scroll = useScroll();

  useFrame((state) => {
    if (group.current) {
      // Smoothly move the gallery along the Z axis based on scroll
      // Multiply by a factor that allows seeing all images
      const scrollOffset = scroll.offset;
      group.current.position.z = THREE.MathUtils.lerp(
        group.current.position.z,
        scrollOffset * (galleryImages.length * 3.5),
        0.1
      );
    }
  });

  return (
    <group ref={group}>
      {galleryImages.map((img, i) => {
        // Structured tunnel layout
        // Alternating sides, receding into depth
        const isRight = i % 2 === 0;
        const x = isRight ? 2.5 : -2.5;
        // Slight varying Y height
        const y = (i % 3 === 0 ? 0.5 : i % 3 === 1 ? -0.5 : 0) + (Math.random() * 0.2 - 0.1);
        const z = -i * 3.5;
        
        // Tilt them slightly inward to face the camera center
        const rotationY = isRight ? -0.15 : 0.15;

        return (
          <WallItem 
            key={img.id} 
            url={img.url} 
            position={[x, y, z]} 
            rotation={[0, rotationY, 0]}
            index={i} 
          />
        );
      })}
    </group>
  );
}

function WallItem({ url, position, rotation, index }: any) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      const targetScale = hovered ? 1.05 : 1;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, 1), 0.1);
      
      // Floating effect
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = position[1] + Math.sin(t + index) * 0.05;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Frame */}
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[3.2, 2.2]} />
        <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
      </mesh>
      
      {/* Image */}
      <DreiImage url={url} scale={[3, 2]} toneMapped={false} />
    </group>
  );
}

export default function Interactive3DWall() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (isMobile) {
    return (
      <section className="py-20 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-heading font-bold mb-6">Moments in Action</h2>
          <div className="grid grid-cols-2 gap-4">
            {galleryImages.slice(0, 4).map((img) => (
              <div key={img.id} className="rounded-xl overflow-hidden aspect-square border-4 border-white shadow-lg">
                <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="h-[75vh] bg-foreground relative overflow-hidden">
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center bg-gradient-to-b from-foreground/60 via-transparent to-foreground/80">
        <h2 className="text-5xl md:text-6xl font-heading font-bold text-background mb-4 text-center tracking-tight drop-shadow-lg">
          Stories in Depth
        </h2>
        <p className="text-background/90 max-w-lg text-center font-medium drop-shadow-md">
          Scroll to navigate through visual moments of community impact and solidarity.
        </p>
      </div>
      
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
        {/* Adds fog to blend receding images into the dark background */}
        <fog attach="fog" args={["#121614", 2, 12]} />
        <ambientLight intensity={1} />
        <Suspense fallback={null}>
          <ScrollControls pages={3} damping={0.15} distance={1.5}>
            <ImageWallItems />
          </ScrollControls>
        </Suspense>
      </Canvas>
    </section>
  );
}
