import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Target, Zap, Lightbulb, Star } from 'lucide-react'

const values = [
    {
        icon: <Target size={48} />,
        title: "Focus",
        description: "We zero in on your specific goals, ensuring every line of code serves a purpose.",
        color: "#FF5733"
    },
    {
        icon: <Zap size={48} />,
        title: "Speed",
        description: "Rapid development cycles without compromising on performance or stability.",
        color: "#33FF57"
    },
    {
        icon: <Lightbulb size={48} />,
        title: "Innovation",
        description: "Pushing boundaries with the latest tech stack to keep you ahead of the curve.",
        color: "#3357FF"
    },
    {
        icon: <Star size={48} />,
        title: "Quality",
        description: "Rigorous testing and code standards for robust, enterprise-grade solutions.",
        color: "#F3FF33"
    }
]

function Card({ i, title, description, icon, progress, range, targetScale }) {
    const container = useRef(null)

    const scale = useTransform(progress, range, [1, targetScale])

    // Add horizontal shuffle and rotation for an organic "fanned deck" feel
    // Odd cards go right/rotate clock-wise, Even cards go left/rotate anti-clockwise
    const x = useTransform(progress, range, [0, i % 2 === 0 ? -50 : 50])
    const rotate = useTransform(progress, range, [0, i % 2 === 0 ? -3 : 3])

    return (
        <div ref={container} style={{
            height: '50vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'sticky',
            top: `calc(10vh + ${i * 25}px)`
        }}>
            <motion.div
                style={{
                    scale,
                    x, // Apply horizontal shift
                    rotate, // Apply subtle rotation
                    backgroundColor: '#111',
                    borderRadius: '25px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    width: '1000px',
                    maxWidth: '90vw',
                    height: '500px',
                    maxHeight: '60vh',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '50px',
                    position: 'relative',
                    transformOrigin: 'top center',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    pointerEvents: 'auto'
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
                    <span style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>{icon}</span>
                    <h2 style={{ fontSize: '3rem', margin: 0, fontWeight: 600 }}>{title}</h2>
                </div>
                <div style={{ display: 'flex', height: '100%' }}>
                    <div style={{ width: '60%' }}>
                        <p style={{ fontSize: '1.5rem', lineHeight: 1.6, color: '#ccc' }}>{description}</p>
                    </div>
                    <div style={{ width: '40%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {/* Visual abstract element just for flair */}
                        <div style={{
                            width: '100%',
                            height: '100%',
                            background: `linear-gradient(45deg, rgba(255,255,255,0.05), transparent)`,
                            borderRadius: '15px'
                        }} />
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

export default function ValuesSection() {
    const container = useRef(null)

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end']
    })

    return (
        <div ref={container} style={{ marginTop: '10vh', marginBottom: '10vh' }}>
            {/* Header */}
            <div style={{ marginBottom: '10vh', textAlign: 'center', position: 'relative' }}>
                <h3 style={{ textTransform: 'uppercase', color: '#666', fontSize: '1rem', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                    ( Our Core Values )
                </h3>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'white', fontWeight: 300 }}>
                    Delivering Excellence
                </h2>
            </div>

            {values.map((project, i) => {
                // Calculate scale factor for stacking effect
                // The further down the list, the less it scales down (because it's on top)
                const targetScale = 1 - ((values.length - i) * 0.05)
                return (
                    <Card
                        key={i}
                        i={i}
                        {...project}
                        progress={scrollYProgress}
                        range={[i * 0.25, 1]}
                        targetScale={targetScale}
                    />
                )
            })}
        </div>
    )
}
