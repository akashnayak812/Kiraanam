'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';
import { useRef } from 'react';
import { Group } from 'three';

function FloatingItems() {
    const group = useRef<Group>(null);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (group.current) {
            group.current.rotation.x = Math.cos(t / 4) / 8;
            group.current.rotation.y = Math.sin(t / 4) / 8;
            group.current.position.y = (1 + Math.sin(t / 1.5)) / 10;
        }
    });

    return (
        <group ref={group}>
            <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
                <mesh position={[1, 0, -1]} rotation={[0, 0.5, 0]}>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color="#8b5cf6" roughness={0.1} metalness={0.8} />
                </mesh>
            </Float>

            <Float speed={2} rotationIntensity={2} floatIntensity={1.5}>
                <mesh position={[-1.2, 0.5, 0]} rotation={[0.5, 0, 0]}>
                    <sphereGeometry args={[0.6, 32, 32]} />
                    <meshStandardMaterial color="#3b82f6" roughness={0.2} metalness={0.6} />
                </mesh>
            </Float>

            <Float speed={1} rotationIntensity={1} floatIntensity={2.5}>
                <mesh position={[0, -0.8, 0.5]} rotation={[0.5, 0.5, 0]}>
                    <torusGeometry args={[0.5, 0.2, 16, 32]} />
                    <meshStandardMaterial color="#ec4899" roughness={0.1} metalness={0.9} />
                </mesh>
            </Float>
        </group>
    );
}

export default function HeroScene() {
    return (
        <div className="h-[400px] w-full lg:h-[600px]">
            <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
                <Environment preset="city" />
                <ambientLight intensity={0.5} />
                <FloatingItems />
                <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2.5} far={4} />
            </Canvas>
        </div>
    );
}
