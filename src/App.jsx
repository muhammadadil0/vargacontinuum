import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Experience from './components/Experience'
import Overlay from './components/Overlay'

function App() {
  const [lenis, setLenis] = useState(null)
  const [isNavigating, setIsNavigating] = useState(false)

  useEffect(() => {
    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    })

    setLenis(lenisInstance)

    function raf(time) {
      lenisInstance.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      lenisInstance.destroy()
    }
  }, [])

  return (
    <>
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 35 }} gl={{ antialias: false }} dpr={[1, 1]}>
          <Experience isZooming={isNavigating} />
        </Canvas>
      </div>

      <main style={{
        position: 'relative',
        width: '100%',
        zIndex: 1,
        transition: 'opacity 0.6s ease',
        opacity: isNavigating ? 0 : 1,
        pointerEvents: isNavigating ? 'none' : 'auto'
      }}>
        <Overlay lenis={lenis} setIsNavigating={setIsNavigating} />
      </main>
    </>
  )
}

export default App
