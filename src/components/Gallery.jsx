import React from 'react';
import { motion } from 'framer-motion';
import backstageBg from '../assets/images/event_backstage.png';
import luxuryStage from '../assets/images/luxury_wedding_stage.png';
import corporateSetup from '../assets/images/corporate_event_setup.png';
import projectScreens from '../assets/images/project_screens.png';

const Gallery = () => {
    const visuals = [
        { type: 'image', src: backstageBg, title: 'Event Backstage', span: 'var(--span, 2)' },
        { type: 'image', src: corporateSetup, title: 'Corporate Event Setups', span: 'var(--span, 1)' },
        { type: 'image', src: luxuryStage, title: 'Wedding Stages', span: 'var(--span, 1)' },
        { type: 'image', src: projectScreens, title: 'Project Screenshots', span: 'var(--span, 2)' }
    ];

    return (
        <section id="gallery" className="section container" style={{ minHeight: '80vh' }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                style={{ textAlign: 'center', marginBottom: '4rem' }}
            >
                <span style={{ fontSize: '1rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Visual Proof</span>
                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, margin: '1rem 0' }}>
                    Behind The Scenes
                </h2>
                <div style={{ width: '80px', height: '4px', background: '#555', margin: '0 auto' }} />
            </motion.div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
                gridAutoRows: '280px'
            }}>
                {visuals.map((item, index) => {
                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass"
                            style={{
                                '--span': index === 0 || index === 3 ? 'span 2' : 'span 1',
                                gridRow: 'var(--span)',
                                borderRadius: '20px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden',
                                position: 'relative',
                                cursor: 'pointer',
                                padding: 0
                            }}
                        >
                            {item.type === 'image' ? (
                                <img src={item.src} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <div style={{ width: '100%', height: '100%', background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>[Placeholder]</span>
                                </div>
                            )}

                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%)', zIndex: 1 }} />

                            <span style={{
                                position: 'absolute', bottom: '25px', left: '25px',
                                fontSize: '1.2rem', zIndex: 2, letterSpacing: '1px', color: '#fff',
                                fontWeight: 600
                            }}>
                                {item.title}
                            </span>
                        </motion.div>
                    )
                })}
            </div>
        </section>
    );
};

export default Gallery;
