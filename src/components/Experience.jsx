import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, ContactShadows, Environment, Lightformer, Stars } from '@react-three/drei'
import { EffectComposer, Bloom, LUT } from '@react-three/postprocessing'
import { useRef } from 'react'
import { useScroll, useTransform } from 'framer-motion'
import * as THREE from 'three'

export default function Experience({ isZooming }) {
  const { camera } = useThree()

  useFrame((state, delta) => {
    // VORTEX EFFECT - RESTORED:
    // 1. Pull camera BACK (z -> 12) to open up the "hole"
    // 2. Increase FOV (fov -> 90) to create suction feeling
    const targetZ = isZooming ? 12 : 5
    const targetFov = isZooming ? 90 : 35

    // Lerp camera properties
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, delta * 3)
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, delta * 3)
    camera.updateProjectionMatrix()
  })

  return (
    <>
      <color attach="background" args={['#050505']} />

      {/* Subtle Background Particles */}
      <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />

      {/* Lighting */}
      <spotLight position={[20, 20, 10]} penumbra={1} castShadow angle={0.2} shadow-mapSize={[256, 256]} />

      {/* Dynamic Environment */}
      <Environment preset="city">
        <Lightformer intensity={4} position={[10, 5, 0]} scale={[10, 50, 1]} onUpdate={(self) => self.lookAt(0, 0, 0)} />
      </Environment>

      <Float speed={2} rotationIntensity={2} floatIntensity={2}>
        <HeroObject isZooming={isZooming} />
      </Float>

      <ContactShadows resolution={256} scale={20} blur={2} opacity={0.5} far={10} color="#000000" />
    </>
  )
}

function HeroObject({ isZooming }) {
  const mesh = useRef()
  const material = useRef()
  const { viewport, mouse } = useThree()

  // Keep track of rotation speed to prevent snapping
  const rotationParams = useRef({ x: 0, y: 0 })

  useFrame((state, delta) => {
    if (!mesh.current) return

    const time = state.clock.getElapsedTime()
    // Mouse interaction - throttled
    const x = (mouse.x * viewport.width) / 2
    const y = (mouse.y * viewport.height) / 2

    if (!isZooming) {
      // IDLE STATE (Slow Moving)
      // We use incremental rotation here to ensure it recovers smoothly from the fast spin
      // instead of snapping back to a fixed time value.

      mesh.current.rotation.x += delta * 0.15
      mesh.current.rotation.y += delta * 0.2

      // Add subtle mouse influence
      mesh.current.rotation.x += mouse.y * delta * 0.2
      mesh.current.rotation.y += mouse.x * delta * 0.2

      // Breathing effect
      const targetScale = 1 + Math.sin(time * 0.5) * 0.03
      mesh.current.scale.setScalar(THREE.MathUtils.lerp(mesh.current.scale.x, targetScale, delta * 2))

      // Reset material distortion
      if (material.current) {
        material.current.distortion = THREE.MathUtils.lerp(material.current.distortion, 0.5, delta)
        material.current.chromaticAberration = THREE.MathUtils.lerp(material.current.chromaticAberration, 0.5, delta)
      }
    } else {
      // VORTEX STATE (Fast Suction)
      // Spin incredibly fast
      mesh.current.rotation.z += delta * 15
      mesh.current.rotation.x += delta * 5

      // Shrink (Suction)
      mesh.current.scale.setScalar(THREE.MathUtils.lerp(mesh.current.scale.x, 0.01, delta * 2))

      // Maximize distortion
      if (material.current) {
        material.current.distortion = THREE.MathUtils.lerp(material.current.distortion, 3.0, delta * 5)
        material.current.chromaticAberration = THREE.MathUtils.lerp(material.current.chromaticAberration, 1.5, delta * 5)
      }
    }
  })

  return (
    <mesh ref={mesh} position={[0, 0, 0]}>
      <torusKnotGeometry args={[1, 0.3, 128, 32]} />
      <MeshTransmissionMaterial
        ref={material}
        backside={false}
        thickness={2}
        roughness={0}
        transmission={0.95}
        ior={1.5}
        chromaticAberration={0.5}
        anisotropy={0}
        distortion={0.5}
        distortionScale={0.5}
        temporalDistortion={0.5}
        color="#ffffff"
        background={new THREE.Color('#050505')}
        resolution={512}
        samples={6}
      />
    </mesh>
  )
}
