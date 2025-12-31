import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, User, MessageSquare } from 'lucide-react'

export default function ContactSection() {
    const [focused, setFocused] = useState(null)

    const inputStyle = (isFocused) => ({
        width: '100%',
        padding: '1rem 0',
        background: 'transparent',
        border: 'none',
        borderBottom: `2px solid ${isFocused ? '#fff' : 'rgba(255,255,255,0.2)'}`,
        color: 'white',
        fontSize: '1.25rem',
        outline: 'none',
        transition: 'all 0.3s ease',
    })

    const labelStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '0.8rem',
        color: '#888',
        marginBottom: '0.5rem',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        fontSize: '0.9rem'
    }

    return (
        <div style={{
            width: '100%',
            maxWidth: '800px',
            margin: '0 auto',
            padding: '3rem',
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(12px)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            pointerEvents: 'auto',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>

                {/* Name Input */}
                <div style={{ position: 'relative' }}>
                    <label style={labelStyle}>
                        <User size={18} /> Name
                    </label>
                    <motion.input
                        type="text"
                        placeholder="Muhammad Adil"
                        style={inputStyle(focused === 'name')}
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused(null)}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    />
                </div>

                {/* Email Input */}
                <div style={{ position: 'relative' }}>
                    <label style={labelStyle}>
                        <Mail size={18} /> Email
                    </label>
                    <motion.input
                        type="email"
                        placeholder="adilraxiq64@gmail.com"
                        style={inputStyle(focused === 'email')}
                        onFocus={() => setFocused('email')}
                        onBlur={() => setFocused(null)}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    />
                </div>

                {/* Message Input */}
                <div style={{ position: 'relative' }}>
                    <label style={labelStyle}>
                        <MessageSquare size={18} /> Message
                    </label>
                    <motion.textarea
                        rows="4"
                        placeholder="Tell us about your project..."
                        style={{ ...inputStyle(focused === 'message'), resize: 'none' }}
                        onFocus={() => setFocused('message')}
                        onBlur={() => setFocused(null)}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    />
                </div>

                {/* Submit Button */}
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                        background: 'white',
                        color: 'black',
                        border: 'none',
                        padding: '1.2rem 3rem',
                        fontSize: '1rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        borderRadius: '50px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1rem',
                        width: '100%',
                        marginTop: '1rem'
                    }}
                >
                    Send Message
                    <Send size={18} />
                </motion.button>

            </form>
        </div>
    )
}
