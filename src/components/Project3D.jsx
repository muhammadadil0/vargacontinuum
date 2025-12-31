import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, Environment } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'

function Project3DScene({ project, isHovered }) {
    const meshRef = useRef()
    const groupRef = useRef()

    useFrame((state) => {
        if (meshRef.current && groupRef.current) {
            const time = state.clock.getElapsedTime()
            
            // Advanced rotation with multiple axes
            groupRef.current.rotation.y += isHovered ? 0.03 : 0.008
            groupRef.current.rotation.x = Math.sin(time * 0.4) * 0.3 + (isHovered ? 0.5 : 0.1)
            groupRef.current.rotation.z = Math.cos(time * 0.2) * 0.1 + (isHovered ? 0.2 : 0)
            
            // Advanced scale with pulsing effect
            const baseScale = isHovered ? 1.3 : 1
            const pulseScale = 1 + Math.sin(time * 2) * 0.05
            const targetScale = baseScale * pulseScale
            meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15)
            
            // Position animation for floating effect
            const floatY = Math.sin(time * 1.5) * 0.2
            groupRef.current.position.y = floatY + (isHovered ? 0.3 : 0)
        }
    })

    // Different 3D shapes based on project category
    const getShape = () => {
        switch (project.category) {
            case 'Machine Learning':
                return <torusKnotGeometry args={[1, 0.3, 128, 32]} />
            case 'Blockchain':
                return <octahedronGeometry args={[1.2, 0]} />
            case 'Web App':
                return <boxGeometry args={[1.5, 1.5, 1.5]} />
            case 'Mobile App':
                return <tetrahedronGeometry args={[1.3, 0]} />
            default:
                return <icosahedronGeometry args={[1, 0]} />
        }
    }

    return (
        <group ref={groupRef}>
            <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                <mesh ref={meshRef}>
                    {getShape()}
                    <MeshTransmissionMaterial
                        backside
                        backsideThickness={5}
                        thickness={2}
                        roughness={0}
                        transmission={1}
                        ior={1.5}
                        chromaticAberration={1.5}
                        anisotropy={25}
                        distortion={0.5}
                        distortionScale={0.5}
                        temporalDistortion={0.5}
                        color={project.color || "#ffffff"}
                        background={new THREE.Color('#050505')}
                    />
                </mesh>
            </Float>
            <Environment preset="city" />
        </group>
    )
}

export default function Project3D({ title, category, description, details, color, style, index = 0 }) {
    const [isHovered, setIsHovered] = useState(false)
    const containerRef = useRef(null)
    
    const project = { title, category, description, details, color }

    // Stagger animation based on index
    const staggerDelay = index * 0.1

    return (
        <motion.div
            ref={containerRef}
            initial={{ opacity: 0, y: 150, scale: 0.7, rotateX: 45 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            viewport={{ once: false, margin: "-150px" }}
            transition={{ 
                duration: 1, 
                delay: staggerDelay,
                ease: [0.25, 0.1, 0.25, 1],
                type: "spring",
                stiffness: 100
            }}
            whileHover={{ 
                scale: 1.02,
                y: -10,
                transition: { duration: 0.3 }
            }}
            style={{
                pointerEvents: 'auto',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '4px',
                perspective: '1000px',
                ...style
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* 3D Canvas */}
            <div
                style={{
                    width: '100%',
                    height: '400px',
                    position: 'relative',
                    background: 'radial-gradient(circle at center, #1a1a1a 0%, #050505 100%)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    marginBottom: '1.5rem'
                }}
            >
                <Canvas
                    camera={{ position: [0, 0, 5], fov: 50 }}
                    gl={{ antialias: true, alpha: true }}
                    style={{ background: 'transparent' }}
                >
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} />
                    <spotLight
                        position={[0, 10, 0]}
                        angle={0.3}
                        penumbra={1}
                        intensity={2}
                        castShadow
                    />
                    <Project3DScene 
                        project={project} 
                        isHovered={isHovered}
                    />
                </Canvas>

                {/* Overlay gradient */}
                <div
                    style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '40%',
                        background: 'linear-gradient(to top, rgba(5,5,5,0.95) 0%, transparent 100%)',
                        pointerEvents: 'none'
                    }}
                />

                {/* Project Info Overlay */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isHovered ? 1 : 0.7, y: isHovered ? 0 : 10 }}
                    transition={{ duration: 0.3 }}
                    style={{
                        position: 'absolute',
                        bottom: '20px',
                        left: '20px',
                        color: 'white',
                        pointerEvents: 'none',
                        zIndex: 10
                    }}
                >
                    <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', mixBlendMode: 'difference' }}>
                        {project.description}
                    </p>
                </motion.div>

                {/* Glow effect on hover */}
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.3 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '200%',
                            height: '200%',
                            background: `radial-gradient(circle, ${project.color || '#ffffff'}20 0%, transparent 70%)`,
                            pointerEvents: 'none',
                            zIndex: 1
                        }}
                    />
                )}
            </div>

            {/* Project Title and Category */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '2rem', fontWeight: 500, margin: 0, color: 'white' }}>
                    {project.title}
                </h4>
                <span style={{ fontSize: '0.9rem', color: '#666', textTransform: 'uppercase', fontWeight: 600 }}>
                    {project.category}
                </span>
            </div>
            {project.details && (
                <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0.7, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    style={{
                        fontSize: '0.9rem',
                        color: '#888',
                        lineHeight: 1.5,
                        marginTop: '0.5rem',
                        marginBottom: '1rem'
                    }}
                >
                    {project.details}
                </motion.p>
            )}
            <div style={{
                height: '1px',
                width: '100%',
                background: 'rgba(255,255,255,0.2)',
                marginTop: '1rem',
                transform: `scaleX(${isHovered ? 1 : 0})`,
                transformOrigin: 'left',
                transition: 'transform 0.4s ease'
            }} />
        </motion.div>
    )
}

