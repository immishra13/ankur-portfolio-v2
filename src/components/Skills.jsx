import React, { useState } from 'react';
import { motion } from 'framer-motion';

const skillCorrelations = [
    {
        id: 'ui-hospitality',
        tech: { name: 'React & UI', icon: '💻', desc: 'Crafting the user interface and frontend experience.' },
        event: { name: 'Guest Hospitality', icon: '🤝', desc: 'Crafting the human interface and attendee experience.' },
        color: 'var(--tech-primary)'
    },
    {
        id: 'ml-logistics',
        tech: { name: 'Machine Learning', icon: '🧠', desc: 'Finding patterns to optimize digital models.' },
        event: { name: 'Logistics Management', icon: '📦', desc: 'Optimizing the flow of physical resources.' },
        color: '#ff00ff'
    },
    {
        id: 'back-operations',
        tech: { name: 'Node.js Backend', icon: '⚙️', desc: 'The unseen server powering the system.' },
        event: { name: 'Backstage Operations', icon: '🎧', desc: 'The unseen crew powering the live show.' },
        color: 'var(--tech-secondary)'
    },
    {
        id: 'cv-stage',
        tech: { name: 'Computer Vision', icon: '👁️', desc: 'Monitoring and analyzing visual data in real-time.' },
        event: { name: 'Stage Coordination', icon: '🎭', desc: 'Monitoring the visual stage flow in real-time.' },
        color: 'var(--event-primary)'
    },
    {
        id: 'algo-flow',
        tech: { name: 'Python Algorithms', icon: '🐍', desc: 'Executing sequential logic flawlessly.' },
        event: { name: 'Show Flow Management', icon: '⏱️', desc: 'Executing the sequential run-of-show flawlessly.' },
        color: 'var(--event-secondary)'
    }
];

const Skills = () => {
    const [activeConnection, setActiveConnection] = useState(null);

    return (
        <section id="skills" className="section container" style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
            {/* Background elements */}
            <div style={{ position: 'absolute', top: '10%', left: '5%', width: '300px', height: '300px', background: 'radial-gradient(var(--tech-glow), transparent 70%)', opacity: 0.1, zIndex: 0 }} />
            <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '300px', height: '300px', background: 'radial-gradient(var(--event-glow), transparent 70%)', opacity: 0.1, zIndex: 0 }} />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                style={{ textAlign: 'center', marginBottom: '4rem', position: 'relative', zIndex: 1 }}
            >
                <span style={{ fontSize: '1rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>The Neural Network</span>
                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, margin: '1rem 0' }}>Capabilities mapped.</h2>
                <div style={{ width: '80px', height: '4px', background: 'linear-gradient(to right, var(--tech-primary), var(--event-primary))', margin: '0 auto' }} />
                <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '1.5rem auto 0 auto', fontSize: '1.1rem' }}>
                    Hover over any node to see how building digital logic correlates directly to executing real-world operations.
                </p>
            </motion.div>

            <div style={{ position: 'relative', zIndex: 1, maxWidth: '1000px', margin: '0 auto' }}>

                {/* Visual SVG Connections (Desktop Only via CSS hide on small screens, simplified here) */}
                <div className="connections-svg-container" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', zIndex: 0, opacity: 0.4 }}>
                    <svg width="100%" height="100%" style={{ overflow: 'visible' }}>
                        {skillCorrelations.map((item, index) => {
                            const yPos = index * 120 + 60; // Approximate center of card
                            const isActive = activeConnection === item.id;

                            return (
                                <g key={`line-${index}`}>
                                    {/* Default faint line */}
                                    <line
                                        x1="30%" y1={yPos} x2="70%" y2={yPos}
                                        stroke="rgba(255,255,255,0.05)" strokeWidth="2" strokeDasharray="4 4"
                                    />
                                    {/* Active glowing line */}
                                    <motion.line
                                        x1="30%" y1={yPos} x2="70%" y2={yPos}
                                        stroke={item.color}
                                        strokeWidth={isActive ? 3 : 0}
                                        initial={{ pathLength: 0, opacity: 0 }}
                                        animate={{
                                            pathLength: isActive ? 1 : 0,
                                            opacity: isActive ? 1 : 0,
                                            filter: isActive ? `drop-shadow(0 0 10px ${item.color})` : 'none'
                                        }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </g>
                            )
                        })}
                    </svg>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>

                    {/* Tech Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <h3 className="text-tech" style={{ textAlign: 'center', fontSize: '1.4rem', letterSpacing: '2px', marginBottom: '1rem' }}>TECHNOLOGY</h3>
                        {skillCorrelations.map((item, i) => (
                            <motion.div
                                key={`tech-${i}`}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                onMouseEnter={() => setActiveConnection(item.id)}
                                onMouseLeave={() => setActiveConnection(null)}
                                className="glass"
                                style={{
                                    padding: '1.5rem', borderRadius: '16px', position: 'relative', cursor: 'pointer',
                                    border: activeConnection === item.id ? `1px solid ${item.color}` : '1px solid rgba(255,255,255,0.05)',
                                    background: activeConnection === item.id ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.4)',
                                    boxShadow: activeConnection === item.id ? `0 0 20px ${item.color}30` : 'none',
                                    transition: 'all 0.3s'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <span style={{ fontSize: '2rem' }}>{item.tech.icon}</span>
                                    <div>
                                        <h4 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0, color: '#fff' }}>{item.tech.name}</h4>
                                        <motion.p
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: activeConnection === item.id ? 'auto' : 0, opacity: activeConnection === item.id ? 1 : 0 }}
                                            style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '8px', overflow: 'hidden' }}
                                        >
                                            {item.tech.desc}
                                        </motion.p>
                                    </div>
                                </div>
                                {/* Connection Dot */}
                                <div style={{
                                    position: 'absolute', right: '-8px', top: '50%', transform: 'translateY(-50%)',
                                    width: '16px', height: '16px', borderRadius: '50%', background: activeConnection === item.id ? item.color : '#333',
                                    boxShadow: activeConnection === item.id ? `0 0 10px ${item.color}` : 'none', transition: 'all 0.3s'
                                }} />
                            </motion.div>
                        ))}
                    </div>

                    {/* Event Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <h3 className="text-event" style={{ textAlign: 'center', fontSize: '1.4rem', letterSpacing: '2px', marginBottom: '1rem' }}>OPERATIONS</h3>
                        {skillCorrelations.map((item, i) => (
                            <motion.div
                                key={`event-${i}`}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                onMouseEnter={() => setActiveConnection(item.id)}
                                onMouseLeave={() => setActiveConnection(null)}
                                className="glass"
                                style={{
                                    padding: '1.5rem', borderRadius: '16px', position: 'relative', cursor: 'pointer',
                                    border: activeConnection === item.id ? `1px solid ${item.color}` : '1px solid rgba(255,255,255,0.05)',
                                    background: activeConnection === item.id ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.4)',
                                    boxShadow: activeConnection === item.id ? `0 0 20px ${item.color}30` : 'none',
                                    transition: 'all 0.3s'
                                }}
                            >
                                {/* Connection Dot */}
                                <div style={{
                                    position: 'absolute', left: '-8px', top: '50%', transform: 'translateY(-50%)',
                                    width: '16px', height: '16px', borderRadius: '50%', background: activeConnection === item.id ? item.color : '#333',
                                    boxShadow: activeConnection === item.id ? `0 0 10px ${item.color}` : 'none', transition: 'all 0.3s'
                                }} />

                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <span style={{ fontSize: '2rem' }}>{item.event.icon}</span>
                                    <div>
                                        <h4 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0, color: '#fff' }}>{item.event.name}</h4>
                                        <motion.p
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: activeConnection === item.id ? 'auto' : 0, opacity: activeConnection === item.id ? 1 : 0 }}
                                            style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '8px', overflow: 'hidden' }}
                                        >
                                            {item.event.desc}
                                        </motion.p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>

            {/* Mobile query fix for SVG */}
            <style>{`
                @media (max-width: 768px) {
                    .connections-svg-container { display: none !important; }
                    #skills .grid-2 { grid-template-columns: 1fr !important; gap: 3rem !important; }
                    #skills > div > div { grid-template-columns: 1fr !important; }
                    #skills > div > div > div > div[style*="position: absolute"] { display: none !important; }
                }
            `}</style>
        </section>
    );
};

export default Skills;
