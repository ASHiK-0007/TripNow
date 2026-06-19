import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
    Float,
    MeshTransmissionMaterial,
    Environment,
    Sphere,
    Torus,
    MeshDistortMaterial,
    Trail,
    Sparkles,
    useTexture
} from '@react-three/drei';
import * as THREE from 'three';

// Sleek Glowing Sphere - Premium glass look
function GlassSphere({ position, size = 1, color = "#10b981", speed = 1 }) {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3;
            meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
            meshRef.current.rotation.z = state.clock.elapsedTime * 0.15;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh ref={meshRef} position={position}>
                <icosahedronGeometry args={[size, 1]} />
                <MeshTransmissionMaterial
                    backside
                    samples={16}
                    resolution={512}
                    transmission={0.95}
                    roughness={0.1}
                    thickness={0.5}
                    ior={1.5}
                    chromaticAberration={0.06}
                    anisotropy={0.1}
                    distortion={0.2}
                    distortionScale={0.3}
                    temporalDistortion={0.1}
                    color={color}
                />
            </mesh>
        </Float>
    );
}

// Flowing Ring - Premium torus with gradient
function FlowingRing({ position, size = 2, color = "#3b82f6" }) {
    const ringRef = useRef();

    useFrame((state) => {
        if (ringRef.current) {
            ringRef.current.rotation.x = state.clock.elapsedTime * 0.2;
            ringRef.current.rotation.y = state.clock.elapsedTime * 0.3;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.3}>
            <mesh ref={ringRef} position={position}>
                <torusGeometry args={[size, size * 0.15, 32, 100]} />
                <meshStandardMaterial
                    color={color}
                    metalness={0.9}
                    roughness={0.1}
                    envMapIntensity={2}
                />
            </mesh>
        </Float>
    );
}

// Abstract flowing wave mesh
function FlowingWave({ position = [0, -2, 0] }) {
    const meshRef = useRef();

    const geometry = useMemo(() => {
        const geo = new THREE.PlaneGeometry(20, 20, 64, 64);
        return geo;
    }, []);

    useFrame((state) => {
        if (meshRef.current) {
            const positions = meshRef.current.geometry.attributes.position;
            const time = state.clock.elapsedTime;

            for (let i = 0; i < positions.count; i++) {
                const x = positions.getX(i);
                const y = positions.getY(i);
                const z = Math.sin(x * 0.5 + time) * 0.3 + Math.cos(y * 0.5 + time) * 0.3;
                positions.setZ(i, z);
            }
            positions.needsUpdate = true;
        }
    });

    return (
        <mesh ref={meshRef} position={position} rotation={[-Math.PI / 2, 0, 0]} geometry={geometry}>
            <meshStandardMaterial
                color="#10b981"
                metalness={0.8}
                roughness={0.2}
                wireframe={true}
                transparent
                opacity={0.15}
            />
        </mesh>
    );
}

// Particle trail that follows mouse
function ParticleField() {
    const count = 200;
    const mesh = useRef();

    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 20;
            const y = (Math.random() - 0.5) * 15;
            const z = (Math.random() - 0.5) * 10;
            temp.push({ x, y, z });
        }
        return temp;
    }, []);

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        particles.forEach((p, i) => {
            pos[i * 3] = p.x;
            pos[i * 3 + 1] = p.y;
            pos[i * 3 + 2] = p.z;
        });
        return pos;
    }, [particles]);

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
            mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
        }
    });

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                color="#10b981"
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    );
}

// Glowing orb with trail effect
function GlowOrb({ startPosition, color = "#10b981", speed = 1 }) {
    const meshRef = useRef();
    const initialPos = useMemo(() => [...startPosition], []);

    useFrame((state) => {
        if (meshRef.current) {
            const t = state.clock.elapsedTime * speed;
            meshRef.current.position.x = initialPos[0] + Math.sin(t) * 3;
            meshRef.current.position.y = initialPos[1] + Math.cos(t * 0.7) * 2;
            meshRef.current.position.z = initialPos[2] + Math.sin(t * 0.5) * 1.5;
        }
    });

    return (
        <Trail
            width={1}
            length={8}
            color={color}
            attenuation={(t) => t * t}
        >
            <mesh ref={meshRef} position={startPosition}>
                <sphereGeometry args={[0.15, 32, 32]} />
                <meshBasicMaterial color={color} />
            </mesh>
        </Trail>
    );
}

// Floating diamond/crystal
function Crystal({ position, size = 0.5, color = "#8b5cf6" }) {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.2;
        }
    });

    return (
        <mesh ref={meshRef} position={position}>
            <octahedronGeometry args={[size, 0]} />
            <MeshTransmissionMaterial
                backside
                samples={8}
                resolution={256}
                transmission={0.9}
                roughness={0}
                thickness={0.3}
                ior={2.4}
                chromaticAberration={0.1}
                color={color}
            />
        </mesh>
    );
}

// Abstract morphing blob
function MorphingBlob({ position, size = 1.5, color = "#10b981" }) {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <mesh ref={meshRef} position={position}>
                <icosahedronGeometry args={[size, 4]} />
                <MeshDistortMaterial
                    color={color}
                    attach="material"
                    distort={0.4}
                    speed={2}
                    roughness={0.1}
                    metalness={0.8}
                />
            </mesh>
        </Float>
    );
}

// Gradient background plane
function GradientBackground() {
    const meshRef = useRef();

    return (
        <mesh position={[0, 0, -10]} scale={[50, 50, 1]}>
            <planeGeometry />
            <meshBasicMaterial color="#FFFDF7" />
        </mesh>
    );
}

// Connection lines between points
function ConnectionLines() {
    const linesRef = useRef();

    const points = useMemo(() => [
        new THREE.Vector3(-5, 2, 0),
        new THREE.Vector3(-2, -1, 1),
        new THREE.Vector3(1, 2, -1),
        new THREE.Vector3(4, 0, 0),
        new THREE.Vector3(6, 2, 1),
    ], []);

    const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
    const curvePoints = curve.getPoints(100);

    useFrame((state) => {
        if (linesRef.current) {
            linesRef.current.material.dashOffset = -state.clock.elapsedTime * 0.5;
        }
    });

    return (
        <line ref={linesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={curvePoints.length}
                    array={new Float32Array(curvePoints.flatMap(p => [p.x, p.y, p.z]))}
                    itemSize={3}
                />
            </bufferGeometry>
            <lineDashedMaterial color="#10b981" dashSize={0.3} gapSize={0.15} opacity={0.5} transparent />
        </line>
    );
}

// Main Premium Scene
function PremiumScene() {
    return (
        <>
            {/* Premium Lighting */}
            <ambientLight intensity={0.3} />
            <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
            <pointLight position={[-10, 5, -10]} intensity={0.5} color="#10b981" />
            <pointLight position={[10, -5, 10]} intensity={0.5} color="#3b82f6" />
            <spotLight position={[0, 10, 0]} intensity={0.8} angle={0.6} penumbra={1} color="#ffffff" />

            {/* Environment for reflections */}
            <Environment preset="city" />

            {/* Background elements */}
            <GradientBackground />
            <FlowingWave position={[0, -4, -5]} />
            <ParticleField />

            {/* Main glass spheres */}
            <GlassSphere position={[-4, 2, -2]} size={1.2} color="#10b981" speed={0.8} />
            <GlassSphere position={[4, 1, -1]} size={0.8} color="#3b82f6" speed={1.2} />
            <GlassSphere position={[0, 3, -3]} size={0.6} color="#8b5cf6" speed={1} />

            {/* Flowing rings */}
            <FlowingRing position={[-3, 0, -4]} size={1.5} color="#10b981" />
            <FlowingRing position={[5, 2, -3]} size={1} color="#3b82f6" />

            {/* Crystals */}
            <Crystal position={[2, -1, 0]} size={0.6} color="#10b981" />
            <Crystal position={[-5, 1, -1]} size={0.4} color="#3b82f6" />
            <Crystal position={[6, 0, -2]} size={0.5} color="#8b5cf6" />

            {/* Morphing blobs */}
            <MorphingBlob position={[-6, -1, -3]} size={1} color="#10b981" />
            <MorphingBlob position={[7, 1, -4]} size={0.8} color="#3b82f6" />

            {/* Glowing orbs with trails */}
            <GlowOrb startPosition={[-3, 1, 0]} color="#10b981" speed={0.5} />
            <GlowOrb startPosition={[3, -1, 1]} color="#3b82f6" speed={0.7} />
            <GlowOrb startPosition={[0, 2, -1]} color="#8b5cf6" speed={0.6} />

            {/* Connection lines */}
            <ConnectionLines />

            {/* Sparkles throughout */}
            <Sparkles
                count={100}
                scale={15}
                size={3}
                speed={0.4}
                color="#10b981"
                opacity={0.5}
            />
            <Sparkles
                count={50}
                scale={12}
                size={2}
                speed={0.3}
                color="#3b82f6"
                opacity={0.3}
            />
        </>
    );
}

// Camera controller for subtle movement
function CameraController() {
    const { camera } = useThree();

    useFrame((state) => {
        camera.position.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.5;
        camera.position.y = 2 + Math.cos(state.clock.elapsedTime * 0.1) * 0.3;
        camera.lookAt(0, 0, 0);
    });

    return null;
}

// Main Export Component
const RideScene3D = ({ className = '', height = '100%', fullPage = false }) => {
    return (
        <div
            className={`${className}`}
            style={{
                height: fullPage ? '100vh' : height,
                width: '100%',
                position: fullPage ? 'fixed' : 'relative',
                top: fullPage ? 0 : 'auto',
                left: fullPage ? 0 : 'auto',
                zIndex: fullPage ? 0 : 'auto',
            }}
        >
            <Canvas
                camera={{ position: [0, 2, 10], fov: 50 }}
                style={{ background: 'transparent' }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
            >
                <CameraController />
                <PremiumScene />
            </Canvas>
        </div>
    );
};

export default RideScene3D;
