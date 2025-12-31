import { motion } from 'framer-motion'
import ProjectImage from './ProjectImage'
import Testimonials from './Testimonials'
import ServicesSection from './ServicesSection'
import ValuesSection from './ValuesSection'
import ProcessSection from './ProcessSection'
import ContactSection from './ContactSection'

const Section = ({ children, style }) => {
    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.17, 0.55, 0.55, 1] }}
            viewport={{ once: false, margin: "-100px" }}
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '0 5vw',
                ...style
            }}
        >
            {children}
        </motion.section>
    )
}

export default function Overlay({ lenis, setIsNavigating }) {

    const handleNavClick = (e, id) => {
        e.preventDefault()
        if (!lenis) return

        // Trigger Zoom Out/In Effect
        setIsNavigating(true)

        // Wait for zoom animation (e.g., 600ms), then scroll
        setTimeout(() => {
            lenis.scrollTo(id)

            // Wait for scroll to settle a bit or just release immediately if we want a "tunnel travel" feel
            // Let's release shortly after scroll starts to allow content to fade back in
            setTimeout(() => {
                setIsNavigating(false)
            }, 800)
        }, 600)
    }

    return (
        <div style={{ width: '100%', pointerEvents: 'none' }}>

            {/* Navbar - Fixed */}
            <header style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                padding: '2rem 5vw',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 10,
                pointerEvents: 'auto',
                mixBlendMode: 'difference',
                color: 'white'
            }}>
                <a href="#home" onClick={(e) => handleNavClick(e, '#home')} style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.05em', textDecoration: 'none', color: 'white', cursor: 'pointer', lineHeight: 1 }}>varg<br />Continuum</a>
                <nav>
                    <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', fontSize: '0.9rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0, padding: 0 }}>
                        <li><a href="#home" onClick={(e) => handleNavClick(e, '#home')} style={{ textDecoration: 'none', color: 'white', cursor: 'pointer' }}>Home</a></li>
                        <li><a href="#about" onClick={(e) => handleNavClick(e, '#about')} style={{ textDecoration: 'none', color: 'white', cursor: 'pointer' }}>About</a></li>
                        <li><a href="#work" onClick={(e) => handleNavClick(e, '#work')} style={{ textDecoration: 'none', color: 'white', cursor: 'pointer' }}>Work</a></li>
                        <li><a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} style={{ textDecoration: 'none', color: 'white', cursor: 'pointer' }}>Contact</a></li>
                    </ul>
                </nav>
            </header>

            <div style={{ pointerEvents: 'none' }}>
                {/* Home Section */}
                <Section id="home" style={{ alignItems: 'flex-start', justifyContent: 'center' }}>
                    <h1 style={{ fontSize: '15vw', lineHeight: 0.85, letterSpacing: '-0.05em', fontWeight: 600, margin: 0, color: 'white' }}>
                        varg<br />
                        Continuum
                    </h1>
                    <p style={{ marginTop: '2rem', fontSize: '1.5rem', fontWeight: 300, maxWidth: '500px', color: '#ccc', lineHeight: 1.6 }}>
                        Building the future of digital innovation.<br />
                        We create cutting-edge applications, intelligent systems, and blockchain solutions.
                    </p>
                </Section>

                {/* About Section */}
                <div id="about">
                    <Section style={{ alignItems: 'flex-start', paddingBottom: '5vh' }}>
                        <AnimatedText>
                            <h3 style={{ fontSize: '1.2rem', textTransform: 'uppercase', marginBottom: '2rem', color: '#666' }}>(Who We Are)</h3>
                        </AnimatedText>
                        <AnimatedText delay={0.1}>
                            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 4rem)', fontWeight: 300, lineHeight: 1.3, maxWidth: '90%', color: 'white' }}>
                                We are a full-spectrum <span style={{ color: '#fff' }}>software development company</span>.
                                Specializing in mobile applications, web platforms, <span style={{ color: '#fff' }}>Machine Learning solutions</span>, and <span style={{ color: '#fff' }}>Blockchain technology</span>. We transform ideas into scalable, innovative products.
                            </h2>
                        </AnimatedText>
                    </Section>

                    {/* Services Subsection */}
                    <Section style={{ alignItems: 'flex-start', minHeight: 'auto', paddingBottom: '10vh' }}>
                        <div style={{ width: '100%' }}>
                            <AnimatedText>
                                <h3 style={{ fontSize: '1.2rem', textTransform: 'uppercase', marginBottom: '2rem', color: '#666' }}>(Services)</h3>
                            </AnimatedText>
                            <ServicesSection />
                        </div>
                    </Section>

                    {/* Values Section */}
                    <Section style={{ minHeight: 'auto', paddingBottom: '10vh', justifyContent: 'center' }}>
                        <ValuesSection />
                    </Section>

                    {/* Process Section */}
                    <Section style={{ minHeight: 'auto', paddingBottom: '15vh', justifyContent: 'center' }}>
                        <ProcessSection />
                    </Section>
                </div>

                {/* Work Section */}
                <div id="work">
                    <Section style={{ minHeight: 'auto', paddingBottom: '0' }}>
                        <div style={{ width: '100%', marginBottom: '5rem' }}>
                            <AnimatedText>
                                <h3 style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', marginBottom: '1rem', color: 'white', fontWeight: 300, letterSpacing: '-0.05em' }}>Selected Works</h3>
                            </AnimatedText>
                            <AnimatedText delay={0.1}>
                                <p style={{ fontSize: '1.2rem', color: '#888', maxWidth: '600px' }}>
                                    A collection of our latest projects showcasing innovation across mobile, web, AI, and blockchain technologies.
                                </p>
                            </AnimatedText>
                        </div>
                    </Section>

                    {/* Projects Container - Full Screen Sticky */}
                    <div style={{
                        width: '100%',
                        position: 'relative',
                        padding: 0,
                        margin: 0
                    }}>
                        <ProjectImage
                            title="AI Analytics Platform"
                            category="Machine Learning"
                            description="Enterprise ML solution with real-time predictions and advanced analytics"
                            details="Built with TensorFlow, Python, and React. Processes 10M+ data points daily with 95% accuracy."
                            image="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2565&auto=format&fit=crop"
                            index={0}
                            totalProjects={6}
                        />
                        <ProjectImage
                            title="Crypto Wallet App"
                            category="Blockchain"
                            description="Secure multi-chain wallet with DeFi integration and advanced security"
                            details="Ethereum, Polygon, and BSC support. Smart contract audits and 2FA security."
                            image="https://images.unsplash.com/photo-1639322537228-ad71c4295843?q=80&w=2670&auto=format&fit=crop"
                            index={1}
                            totalProjects={6}
                        />
                        <ProjectImage
                            title="E-Commerce Platform"
                            category="Web App"
                            description="Full-stack marketplace with seamless payment integration"
                            details="Next.js, Stripe, MongoDB. Handles 50K+ daily transactions with 99.9% uptime."
                            image="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2564&auto=format&fit=crop"
                            index={2}
                            totalProjects={6}
                        />
                        <ProjectImage
                            title="Fitness Tracking App"
                            category="Mobile App"
                            description="iOS & Android app with AI-powered insights and real-time tracking"
                            details="React Native, Firebase, ML models. 100K+ downloads, 4.8★ rating on App Store."
                            image="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2670&auto=format&fit=crop"
                            index={3}
                            totalProjects={6}
                        />
                        <ProjectImage
                            title="NFT Marketplace"
                            category="Blockchain"
                            description="Decentralized NFT trading platform with seamless user experience"
                            details="Ethereum smart contracts, IPFS storage, Web3 integration. $2M+ in trading volume."
                            image="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2568&auto=format&fit=crop"
                            index={4}
                            totalProjects={6}
                        />
                        <ProjectImage
                            title="Healthcare Dashboard"
                            category="Web App"
                            description="Real-time patient monitoring system with advanced analytics"
                            details="React, WebSocket, PostgreSQL. Used by 500+ healthcare facilities worldwide."
                            image="https://images.unsplash.com/photo-1551601651-2a8555f1a136?q=80&w=2670&auto=format&fit=crop"
                            index={5}
                            totalProjects={6}
                        />
                    </div>
                </div>

                {/* Testimonials Section */}
                <div id="testimonials" style={{ padding: '10vh 5vw', pointerEvents: 'auto' }}>
                    <Section style={{ minHeight: 'auto', paddingBottom: '5vh' }}>
                        <Testimonials />
                    </Section>
                </div>

                {/* Contact Section */}
                <div id="contact">
                    <Section style={{ minHeight: '100vh', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '3rem', paddingTop: '10vh', paddingBottom: '5vh' }}>
                        {/* Contact Header */}
                        <div style={{ textAlign: 'center', marginBottom: '3rem', width: '100%' }}>
                            <AnimatedText>
                                <h3 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#666', marginBottom: '1rem', letterSpacing: '0.1em' }}>(Contact)</h3>
                            </AnimatedText>
                            <AnimatedText delay={0.1}>
                                <h2 style={{ fontSize: 'clamp(4rem, 8vw, 8rem)', lineHeight: 0.9, color: 'white', marginBottom: '1.5rem', fontWeight: 300, letterSpacing: '-0.05em' }}>
                                    Let's Build<br />
                                    Together
                                </h2>
                            </AnimatedText>
                            <AnimatedText delay={0.2}>
                                <p style={{ fontSize: 'clamp(1.1rem, 1.5vw, 1.3rem)', color: '#aaa', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
                                    Ready to bring your idea to life? Get in touch and let's discuss how we can transform your vision into a powerful digital solution.
                                </p>
                            </AnimatedText>
                        </div>

                        {/* Contact Form */}
                        <div style={{ marginBottom: '5rem', width: '100%' }}>
                            <ContactSection />
                        </div>

                        {/* Contact Information */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                            gap: '3rem',
                            width: '100%',
                            maxWidth: '1200px',
                            marginTop: '2rem',
                            marginBottom: '5rem'
                        }}>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                style={{
                                    textAlign: 'center',
                                    padding: '2rem',
                                    background: 'rgba(0, 0, 0, 0.6)', // Increased opacity
                                    backdropFilter: 'blur(12px)', // Stronger blur
                                    borderRadius: '16px',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                                }}
                            >
                                <h4 style={{ fontSize: '1.1rem', color: '#888', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Email</h4>
                                <a href="mailto:adilraxiq64@gmail.com" style={{ fontSize: '1.2rem', color: 'white', textDecoration: 'none', transition: 'color 0.3s' }}>
                                    adilraxiq64@gmail.com
                                </a>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                style={{
                                    textAlign: 'center',
                                    padding: '2rem',
                                    background: 'rgba(0, 0, 0, 0.6)', // Increased opacity
                                    backdropFilter: 'blur(12px)', // Stronger blur
                                    borderRadius: '16px',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                                }}
                            >
                                <h4 style={{ fontSize: '1.1rem', color: '#888', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Phone</h4>
                                <a href="tel:03494996898" style={{ fontSize: '1.2rem', color: 'white', textDecoration: 'none', transition: 'color 0.3s' }}>
                                    03494996898
                                </a>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                style={{
                                    textAlign: 'center',
                                    padding: '2rem',
                                    background: 'rgba(0, 0, 0, 0.6)', // Increased opacity
                                    backdropFilter: 'blur(12px)', // Stronger blur
                                    borderRadius: '16px',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                                }}
                            >
                                <h4 style={{ fontSize: '1.1rem', color: '#888', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Location</h4>
                                <p style={{ fontSize: '1.2rem', color: 'white', margin: 0 }}>
                                    Mardan
                                </p>
                            </motion.div>
                        </div>

                        {/* Social Links */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            style={{
                                display: 'flex',
                                gap: '2.5rem',
                                marginTop: '2rem',
                                flexWrap: 'wrap',
                                justifyContent: 'center'
                            }}
                        >
                            <a href="https://linkedin.com/in/muhammadadil0" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.1rem', color: '#888', textDecoration: 'none', transition: 'color 0.3s' }}>
                                LinkedIn
                            </a>
                            <a href="https://github.com/muhammadadil0" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.1rem', color: '#888', textDecoration: 'none', transition: 'color 0.3s' }}>
                                GitHub
                            </a>
                        </motion.div>
                    </Section>
                </div>

                {/* Footer */}
                <footer style={{
                    width: '100%',
                    padding: '5rem 5vw 3rem',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(0,0,0,0.3)'
                }}>
                    <div style={{
                        maxWidth: '1400px',
                        margin: '0 auto',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '4rem',
                        marginBottom: '3rem'
                    }}>
                        {/* Company Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white', marginBottom: '1.5rem', letterSpacing: '-0.05em' }}>TECHNOVA.</h3>
                            <p style={{ fontSize: '0.95rem', color: '#888', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                                Building the future of digital innovation. We create cutting-edge applications, intelligent systems, and blockchain solutions.
                            </p>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <a href="https://linkedin.com/in/muhammadadil0" target="_blank" rel="noopener noreferrer" style={{ color: '#666', fontSize: '1.2rem', textDecoration: 'none', transition: 'color 0.3s' }}>LinkedIn</a>
                                <a href="https://github.com/muhammadadil0" target="_blank" rel="noopener noreferrer" style={{ color: '#666', fontSize: '1.2rem', textDecoration: 'none', transition: 'color 0.3s' }}>GitHub</a>
                            </div>
                        </motion.div>

                        {/* Services */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'white', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Services</h4>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                <li style={{ marginBottom: '0.8rem' }}>
                                    <a href="#work" style={{ color: '#888', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s' }}>Mobile App Development</a>
                                </li>
                                <li style={{ marginBottom: '0.8rem' }}>
                                    <a href="#work" style={{ color: '#888', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s' }}>Web Development</a>
                                </li>
                                <li style={{ marginBottom: '0.8rem' }}>
                                    <a href="#work" style={{ color: '#888', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s' }}>Machine Learning</a>
                                </li>
                                <li style={{ marginBottom: '0.8rem' }}>
                                    <a href="#work" style={{ color: '#888', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s' }}>Blockchain Solutions</a>
                                </li>
                            </ul>
                        </motion.div>

                        {/* Company */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'white', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Company</h4>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                <li style={{ marginBottom: '0.8rem' }}>
                                    <a href="#about" style={{ color: '#888', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s' }}>About Us</a>
                                </li>
                                <li style={{ marginBottom: '0.8rem' }}>
                                    <a href="#work" style={{ color: '#888', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s' }}>Our Work</a>
                                </li>
                                <li style={{ marginBottom: '0.8rem' }}>
                                    <a href="#contact" style={{ color: '#888', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s' }}>Contact</a>
                                </li>
                            </ul>
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'white', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Get In Touch</h4>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                <li style={{ marginBottom: '0.8rem' }}>
                                    <a href="mailto:adilraxiq64@gmail.com" style={{ color: '#888', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s' }}>adilraxiq64@gmail.com</a>
                                </li>
                                <li style={{ marginBottom: '0.8rem' }}>
                                    <a href="tel:03494996898" style={{ color: '#888', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s' }}>03494996898</a>
                                </li>
                                <li style={{ marginBottom: '0.8rem', color: '#888', fontSize: '0.95rem' }}>
                                    Mardan
                                </li>
                                <li style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: '#aaa', fontSize: '0.85rem', fontWeight: 600 }}>
                                    Yousaf Maaz
                                </li>
                                <li style={{ marginBottom: '0.8rem' }}>
                                    <a href="mailto:yousafmaaz.kakakhel@gmail.com" style={{ color: '#888', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s' }}>yousafmaaz.kakakhel@gmail.com</a>
                                </li>
                                <li style={{ marginBottom: '0.8rem' }}>
                                    <a href="tel:03049737921" style={{ color: '#888', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s' }}>03049737921</a>
                                </li>
                            </ul>
                        </motion.div>
                    </div>

                    {/* Copyright */}
                    <div style={{
                        borderTop: '1px solid rgba(255,255,255,0.1)',
                        paddingTop: '2rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '1rem'
                    }}>
                        <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                            © 2024 Technova. All Rights Reserved.
                        </p>
                        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                            <a href="#" style={{ color: '#666', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s' }}>Privacy Policy</a>
                            <a href="#" style={{ color: '#666', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s' }}>Terms of Service</a>
                        </div>
                    </div>
                </footer>

                {/* Global SVG Filters for Distortion */}
                <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                    <defs>
                        <filter id="liquid">
                            <feTurbulence type="fractalNoise" baseFrequency="0.01 0.005" numOctaves="5" seed="2" result="noise" />
                            <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" />
                        </filter>
                    </defs>
                </svg>
            </div>
        </div>
    )
}

// Fade Up Animation Component
const AnimatedText = ({ children, delay = 0 }) => {
    return (
        <div style={{ overflow: 'hidden' }}>
            <motion.div
                initial={{ y: "100%", opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay, ease: [0.33, 1, 0.68, 1] }} // Cubic bezier for premium feel
                viewport={{ once: true }}
            >
                {children}
            </motion.div>
        </div>
    )
}

import { useState, useRef } from 'react'

function ProjectItem({ title, category, description, img, style }) {
    const [hovered, setHovered] = useState(false)

    return (
        <div
            style={{ pointerEvents: 'auto', cursor: 'pointer', ...style }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div style={{
                width: '100%',
                height: '400px',
                marginBottom: '1.5rem',
                overflow: 'hidden',
                borderRadius: '4px',
                position: 'relative'
            }}>
                {/* Regular Image */}
                <img
                    src={img}
                    alt={title}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                        filter: hovered ? 'url(#liquid) brightness(1.2)' : 'url(#none) brightness(0.8)',
                        transform: hovered ? 'scale(1.05)' : 'scale(1)'
                    }}
                />

                {/* Overlay Info */}
                <div style={{
                    position: 'absolute',
                    bottom: '20px',
                    left: '20px',
                    opacity: hovered ? 1 : 0,
                    transform: hovered ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'all 0.4s ease',
                    color: '#fff',
                    mixBlendMode: 'difference'
                }}>
                    <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{description}</p>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h4 style={{ fontSize: '2rem', fontWeight: 500, margin: 0 }}>
                    <ScrambleText text={title} trigger={hovered} />
                </h4>
                <span style={{ fontSize: '0.9rem', color: '#666', textTransform: 'uppercase', fontWeight: 600 }}>
                    {category}
                </span>
            </div>
            <div style={{
                height: '1px',
                width: '100%',
                background: 'rgba(255,255,255,0.2)',
                marginTop: '1rem',
                transform: `scaleX(${hovered ? 1 : 0})`,
                transformOrigin: 'left',
                transition: 'transform 0.4s ease'
            }} />
        </div>
    )
}
const ScrambleText = ({ text, trigger }) => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*"
    const [display, setDisplay] = useState(text)
    const intervalRef = useRef(null)

    // Simple scramble effect
    if (trigger && display === text) {
        let iterations = 0;
        clearInterval(intervalRef.current)

        intervalRef.current = setInterval(() => {
            setDisplay(prev => text.split("").map((letter, index) => {
                if (index < iterations) return text[index]
                return letters[Math.floor(Math.random() * 26)]
            }).join(""))

            if (iterations >= text.length) clearInterval(intervalRef.current)
            iterations += 1 / 2 // Speed
        }, 30)
    } else if (!trigger && display !== text) {
        // Create a quick reset scramble or just set it
        setDisplay(text)
        clearInterval(intervalRef.current)
    }

    return <span>{display}</span>
}

