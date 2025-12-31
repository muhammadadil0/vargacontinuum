import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function ProjectImage({ title, category, description, details, image, index = 0, totalProjects = 6, style }) {
    const containerRef = useRef(null)
    const [zIndexValue, setZIndexValue] = useState(totalProjects - index)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    // Only opacity changes - removed unnecessary constant transforms
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

    useEffect(() => {
        let lastZIndex = totalProjects - index

        const unsubscribe = scrollYProgress.on('change', (latest) => {
            // Simplified - direct update without throttling for faster response
            let newZIndex
            if (latest >= 0.1 && latest <= 0.9) {
                newZIndex = totalProjects - index
            } else {
                newZIndex = Math.max(1, index)
            }

            // Only update if changed
            if (newZIndex !== lastZIndex) {
                setZIndexValue(newZIndex)
                lastZIndex = newZIndex
            }
        })

        return () => unsubscribe()
    }, [scrollYProgress, index, totalProjects])

    return (
        <div style={{ height: '200vh', position: 'relative', width: '100%', marginTop: index === 0 ? 0 : '-100vh' }}>
            <motion.div
                ref={containerRef}
                style={{
                    position: 'sticky',
                    top: 0,
                    width: '100%',
                    height: '100vh',
                    zIndex: zIndexValue,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    willChange: 'opacity, transform',
                    ...style,
                    opacity
                }}
            >
                <div
                    style={{
                        width: '100%',
                        height: '100%',
                        position: 'relative',
                        overflow: 'hidden',
                        cursor: 'pointer'
                    }}
                >
                    {/* Project Image - Lazy loaded for performance */}
                    <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        decoding="async"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            willChange: 'transform'
                        }}
                    />

                    {/* Gradient Overlay */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: '50%',
                            background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 50%, transparent 100%)',
                            pointerEvents: 'none'
                        }}
                    />

                    {/* Project Info */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: '3rem',
                            left: '3rem',
                            right: '3rem',
                            color: 'white',
                            zIndex: 10
                        }}
                    >
                        <span style={{
                            fontSize: '0.85rem',
                            color: '#aaa',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            marginBottom: '0.5rem',
                            display: 'block'
                        }}>
                            {category}
                        </span>
                        <h3 style={{
                            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                            fontWeight: 300,
                            marginBottom: '1rem',
                            lineHeight: 1.2,
                            letterSpacing: '-0.02em'
                        }}>
                            {title}
                        </h3>
                        <p style={{
                            fontSize: '1.1rem',
                            color: '#ccc',
                            lineHeight: 1.6,
                            marginBottom: '1rem',
                            maxWidth: '600px'
                        }}>
                            {description}
                        </p>
                        {details && (
                            <p style={{
                                fontSize: '0.95rem',
                                color: '#888',
                                lineHeight: 1.5
                            }}>
                                {details}
                            </p>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

