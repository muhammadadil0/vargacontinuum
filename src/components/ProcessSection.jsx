import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Search, PenTool, Code2, Rocket } from 'lucide-react'

const steps = [
    {
        icon: <Search size={64} />,
        title: "Discovery",
        description: "We dive deep into your vision, analyzing requirements and user needs."
    },
    {
        icon: <PenTool size={64} />,
        title: "Design",
        description: "Crafting intuitive interfaces that align with your brand identity."
    },
    {
        icon: <Code2 size={64} />,
        title: "Development",
        description: "Building robust solutions using cutting-edge technologies."
    },
    {
        icon: <Rocket size={64} />,
        title: "Launch",
        description: "Rigorous testing and seamless deployment to the world."
    }
]

export default function ProcessSection() {
    const targetRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: targetRef,
    })

    // Horizontal movement: Moves from 1% to -95% as you scroll down
    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"])

    // Opacity for "fade in/out" feel - not strictly necessary but adds polish
    const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0])

    return (
        <section ref={targetRef} style={{ position: 'relative', height: '300vh' }}>
            <div style={{
                position: 'sticky',
                top: 0,
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden'
            }}>
                {/* Static Header absolute positioned */}
                <div style={{ position: 'absolute', top: '5vh', left: '5vw', zIndex: 10 }}>
                    <h3 style={{ textTransform: 'uppercase', color: '#666', fontSize: '1rem', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                        ( Workflow )
                    </h3>
                    <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', color: 'white', fontWeight: 300 }}>
                        From Concept to Reality
                    </h2>
                </div>

                <motion.div style={{ x, display: 'flex', gap: '4rem', paddingLeft: '50vw' }}>
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            style={{
                                position: 'relative',
                                width: '60vw', // Large cards
                                height: '60vh',
                                flexShrink: 0,
                                perspective: '1000px'
                            }}
                        >
                            <div style={{
                                width: '100%',
                                height: '100%',
                                background: '#111',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '20px',
                                padding: '4rem',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                            }}>
                                {/* Number Background */}
                                <span style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    right: '2rem',
                                    fontSize: '15rem',
                                    fontWeight: 900,
                                    color: 'rgba(255,255,255,0.03)',
                                    lineHeight: 1,
                                    userSelect: 'none'
                                }}>
                                    0{index + 1}
                                </span>

                                <div style={{ position: 'relative', zIndex: 1 }}>
                                    <div style={{ color: '#fff', marginBottom: '2rem', opacity: 0.8 }}>
                                        {step.icon}
                                    </div>
                                    <h3 style={{ fontSize: '4rem', marginBottom: '1.5rem', fontWeight: 600 }}>{step.title}</h3>
                                    <p style={{ fontSize: '1.5rem', color: '#999', lineHeight: 1.5, maxWidth: '80%' }}>
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
