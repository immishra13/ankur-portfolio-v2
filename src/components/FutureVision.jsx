import React from 'react';
import { motion } from 'framer-motion';

const FutureVision = () => {
    return (
        <section className="section container" style={{ padding: '150px 0', position: 'relative' }}>
            <div style={{
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                width: '80%', height: '80%', background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.05) 0%, transparent 70%)',
                zIndex: -1, pointerEvents: 'none'
            }} />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1 }}
                style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto', padding: '0 20px' }}
            >
                <span style={{ fontSize: '1.2rem', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>What I'm Building Next</span>

                <h2 style={{
                    fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                    fontWeight: 300,
                    margin: '3rem 0',
                    lineHeight: 1.4,
                    background: 'linear-gradient(to right, #fff, #888)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    position: 'relative'
                }}>
                    "Focused on building <span style={{ fontWeight: 800, color: 'var(--tech-primary)', WebkitTextFillColor: 'var(--tech-primary)' }}>intelligent systems</span> and <span style={{ fontWeight: 800, color: 'var(--event-primary)', WebkitTextFillColor: 'var(--event-primary)' }}>scalable digital platforms</span> that combine artificial intelligence with real world problem solving."
                </h2>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                    <div style={{ width: '100px', height: '1px', background: 'linear-gradient(to right, transparent, var(--tech-primary))' }} />
                    <div style={{ width: '10px', height: '10px', background: '#fff', borderRadius: '50%', boxShadow: '0 0 10px #fff' }} />
                    <div style={{ width: '100px', height: '1px', background: 'linear-gradient(to left, transparent, var(--event-primary))' }} />
                </div>
            </motion.div>
        </section>
    );
};

export default FutureVision;
