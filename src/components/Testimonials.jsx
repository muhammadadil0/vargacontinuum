import { motion } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "CEO, TechStart Inc.",
        content: "Technova transformed our mobile app from concept to reality. Their expertise in React Native and attention to detail is unmatched. We saw 300% increase in user engagement.",
        rating: 5
    },
    {
        name: "Michael Chen",
        role: "CTO, FinanceFlow",
        content: "The blockchain solution they built for us is revolutionary. Secure, scalable, and exactly what we needed. Our transaction volume increased by 500% in the first quarter.",
        rating: 5
    },
    {
        name: "Emily Rodriguez",
        role: "Product Manager, HealthCare Plus",
        content: "Their machine learning models have been game-changing for our patient monitoring system. The accuracy and real-time predictions exceeded all our expectations.",
        rating: 5
    },
    {
        name: "David Kim",
        role: "Founder, E-Commerce Pro",
        content: "The web platform they developed handles millions of transactions seamlessly. The team is professional, responsive, and truly understands modern web architecture.",
        rating: 5
    },
    {
        name: "Lisa Anderson",
        role: "Director, Innovation Labs",
        content: "Working with Technova has been exceptional. They delivered a complex AI system on time and within budget. Their technical expertise is world-class.",
        rating: 5
    },
    {
        name: "James Wilson",
        role: "VP Engineering, CloudScale",
        content: "The DeFi platform they built is production-ready and secure. Their blockchain expertise helped us launch successfully in just 3 months. Highly recommended!",
        rating: 5
    }
]

export default function Testimonials() {
    const containerRef = useRef(null)

    // Duplicate testimonials for seamless loop
    const duplicatedTestimonials = [...testimonials, ...testimonials]

    return (
        <div style={{
            width: '100%',
            padding: '10vh 0',
            overflow: 'hidden',
            position: 'relative',
            pointerEvents: 'none'
        }}>
            <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                <motion.h3
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{
                        fontSize: 'clamp(2rem, 4vw, 4rem)',
                        fontWeight: 300,
                        color: 'white',
                        marginBottom: '1rem',
                        letterSpacing: '-0.05em'
                    }}
                >
                    What Our Clients Say
                </motion.h3>
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    style={{
                        fontSize: '1.2rem',
                        color: '#888',
                        maxWidth: '600px',
                        margin: '0 auto'
                    }}
                >
                    Trusted by leading companies worldwide
                </motion.p>
            </div>

            <div
                ref={containerRef}
                style={{
                    position: 'relative',
                    width: '100%',
                    overflow: 'hidden',
                    marginTop: '3rem'
                }}
            >
                <motion.div
                    animate={{
                        x: ['0%', '-50%']
                    }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: 'linear'
                    }}
                    style={{
                        display: 'flex',
                        width: 'fit-content',
                        gap: '2rem'
                    }}
                >
                    {duplicatedTestimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            style={{
                                minWidth: '400px',
                                maxWidth: '500px',
                                background: 'rgba(255,255,255,0.03)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '16px',
                                padding: '2.5rem',
                                textAlign: 'center',
                                flexShrink: 0,
                                pointerEvents: 'auto'
                            }}
                        >
                            {/* Stars */}
                            <div style={{
                                display: 'flex',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                marginBottom: '1.5rem'
                            }}>
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <span key={i} style={{ color: '#ffd700', fontSize: '1.3rem' }}>★</span>
                                ))}
                            </div>

                            {/* Content */}
                            <p style={{
                                fontSize: '1.1rem',
                                color: '#ddd',
                                lineHeight: 1.8,
                                marginBottom: '1.5rem',
                                fontStyle: 'italic'
                            }}>
                                "{testimonial.content}"
                            </p>

                            {/* Author */}
                            <div>
                                <h4 style={{
                                    fontSize: '1.1rem',
                                    color: 'white',
                                    marginBottom: '0.5rem',
                                    fontWeight: 600
                                }}>
                                    {testimonial.name}
                                </h4>
                                <p style={{
                                    fontSize: '0.95rem',
                                    color: '#888'
                                }}>
                                    {testimonial.role}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    )
}

