import { useRef, useState, useEffect } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { Code, Smartphone, Palette, TrendingUp, Server, Shield, Database, Cpu, ArrowUpRight } from 'lucide-react'

const services = [
    {
        icon: <Code />,
        title: "Web Development",
        description: "Next-gen web applications built for speed, scale, and performance.",
        colSpan: 2
    },
    {
        icon: <Smartphone />,
        title: "Mobile App Development",
        description: "Native & Cross-platform solutions.",
        colSpan: 1
    },
    {
        icon: <Cpu />,
        title: "AI Solutions",
        description: "Intelligent automation & predictive models.",
        colSpan: 1
    },
    {
        icon: <Palette />,
        title: "UI/UX Design",
        description: "Crafting intuitive digital experiences that users love.",
        colSpan: 1
    },
    {
        icon: <Shield />,
        title: "Cyber Security",
        description: "Enterprise-grade protection.",
        colSpan: 1
    },
    {
        icon: <Server />,
        title: "Cloud Infrastructure",
        description: "Scalable backend architectures.",
        colSpan: 1
    },
    {
        icon: <TrendingUp />,
        title: "Growth Marketing",
        description: "Data-driven strategies.",
        colSpan: 1
    }
]

function Card({ children, colSpan = 1 }) {
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    const radius = useMotionValue(0)
    const cardRef = useRef(null)

    useEffect(() => {
        const handleMouseMove = ({ clientX, clientY }) => {
            const { left, top, width, height } = cardRef.current.getBoundingClientRect()
            mouseX.set(clientX - left)
            mouseY.set(clientY - top)
            radius.set(Math.sqrt(width ** 2 + height ** 2))
        }

        // Add event listener to window or specific container if needed, 
        // but here we just use onMouseMove on the card for local spotlight 
        // or we can use a global listener for a cooler "flashlight" effect.
        // Let's stick to local hover for performance and cleaner look.
    }, [mouseX, mouseY, radius])

    function onMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top } = currentTarget.getBoundingClientRect()
        mouseX.set(clientX - left)
        mouseY.set(clientY - top)
    }

    const bg = useMotionTemplate`radial-gradient(
    600px circle at ${mouseX}px ${mouseY}px,
    rgba(255, 255, 255, 0.15),
    transparent 80%
  )`

    const border = useMotionTemplate`radial-gradient(
    400px circle at ${mouseX}px ${mouseY}px,
    rgba(255, 255, 255, 0.5),
    transparent 80%
  )`

    return (
        <div
            ref={cardRef}
            onMouseMove={onMouseMove}
            className={`service-card-wrapper ${colSpan === 2 ? 'col-span-2' : ''}`}
            style={{
                position: 'relative',
                height: '100%',
                minHeight: '280px',
                gridColumn: colSpan === 2 ? 'span 2' : 'span 1'
            }}
        >
            {/* Border Glow */}
            <motion.div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: border,
                    borderRadius: '16px',
                    zIndex: 1,
                    opacity: 0.6
                }}
            />

            {/* Card Background & Content */}
            <div style={{
                position: 'absolute',
                inset: '1px',
                background: 'rgba(23, 23, 23, 0.8)', // Slightly lighter than black for contrast
                borderRadius: '15px',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                padding: '2rem',
                overflow: 'hidden',
                backdropFilter: 'blur(20px)'
            }}>
                {/* Spotlight on Background */}
                <motion.div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: bg,
                        opacity: 0,
                        zIndex: -1,
                    }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                />

                {/* Grain Texture */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.05,
                    background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    pointerEvents: 'none'
                }} />

                {children}
            </div>
        </div>
    )
}

export default function ServicesSection() {
    return (
        <div style={{ width: '100%' }}>
            <style>{`
        .services-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .services-grid {
            grid-template-columns: repeat(3, 1fr);
          }
          .col-span-2 {
            grid-column: span 2;
          }
        }
      `}</style>

            <div className="services-grid" style={{ marginTop: '3rem' }}>
                {services.map((service, index) => (
                    <Card key={index} colSpan={service.colSpan}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: 'auto'
                        }}>
                            <div style={{
                                padding: '1rem',
                                background: 'rgba(255,255,255,0.05)',
                                borderRadius: '12px',
                                color: '#fff',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                {service.icon}
                            </div>
                            <div style={{
                                color: 'rgba(255,255,255,0.3)',
                            }}>
                                <ArrowUpRight size={24} />
                            </div>
                        </div>

                        <div style={{ marginTop: '3rem', position: 'relative', zIndex: 10 }}>
                            <h3 style={{
                                fontSize: '1.5rem',
                                fontWeight: 600,
                                color: 'white',
                                marginBottom: '0.75rem',
                                letterSpacing: '-0.02em',
                                textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                            }}>
                                {service.title}
                            </h3>
                            <p style={{
                                fontSize: '1rem',
                                color: '#aaa',
                                lineHeight: 1.5,
                                maxWidth: '90%'
                            }}>
                                {service.description}
                            </p>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}
