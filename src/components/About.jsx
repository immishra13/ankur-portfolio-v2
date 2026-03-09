import React from 'react';
import { motion } from 'framer-motion';
import ankurProfile from '../assets/images/ankur_profile.png';

const About = () => {
    return (
        <section id="about" className="section container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                style={{ textAlign: 'center', marginBottom: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
                {/* Stylized Profile Avatar */}
                <motion.div
                    initial={{ scale: 0.8, filter: 'blur(10px)' }}
                    whileInView={{ scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 1, delay: 0.2 }}
                    style={{
                        width: '180px', height: '180px', borderRadius: '50%', marginBottom: '2rem',
                        padding: '4px', background: 'linear-gradient(135deg, var(--tech-primary), var(--event-primary))',
                        boxShadow: '0 0 30px rgba(0,240,255,0.15), 0 0 30px rgba(245,208,97,0.15)',
                        position: 'relative'
                    }}
                >
                    <div style={{ position: 'absolute', inset: '-10px', rounded: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)', zIndex: -1 }} />
                    <img src={ankurProfile} alt="Ankur Kumar Mishra" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '2px solid #010103' }} />
                </motion.div>

                <span style={{ fontSize: '1rem', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>The Synthesis</span>
                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, margin: '1rem 0', letterSpacing: '2px' }}>
                    Bridging Two Worlds
                </h2>
                <div style={{ width: '100px', height: '4px', background: 'linear-gradient(to right, var(--tech-primary), var(--event-primary))', margin: '0 auto', boxShadow: '0 0 15px rgba(255,255,255,0.3)' }} />
            </motion.div>

            <div className="grid-2">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="glass-tech hover-glow-tech"
                    style={{ padding: '3.5rem', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}
                >
                    <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'radial-gradient(var(--tech-glow), transparent 70%)', opacity: 0.3 }} />
                    <h3 className="text-tech" style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 700 }}>Intelligent Systems</h3>
                    <p style={{ fontSize: '1.15rem', marginBottom: '1.5rem', lineHeight: 1.8, color: '#e2e8f0' }}>
                        As a Computer Science Engineering specializing in AI & Machine Learning, I build the future.
                        I engineer AI systems, web platforms, and intelligent digital tools that solve complex, real-world problems.
                    </p>
                    <p style={{ fontSize: '1.15rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
                        From predictive modeling to full-stack scaling, my technical foundation ensures reliability, speed, and cutting-edge performance.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="glass-event hover-glow-event"
                    style={{ padding: '3.5rem', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}
                >
                    <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'radial-gradient(var(--event-glow), transparent 70%)', opacity: 0.3 }} />
                    <h3 className="text-event" style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 700 }}>Real-World Execution</h3>
                    <p style={{ fontSize: '1.15rem', marginBottom: '1.5rem', lineHeight: 1.8, color: '#e2e8f0' }}>
                        But I don't just stay behind the screen. Having managed responsibilities across 40+ high-stakes weddings and corporate events, I understand physical orchestration.
                    </p>
                    <p style={{ fontSize: '1.15rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
                        I combine analytical technical thinking with real-world coordination, handling production logistics when failure is not an option.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
