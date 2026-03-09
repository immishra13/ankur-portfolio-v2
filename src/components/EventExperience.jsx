import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Ticket } from 'lucide-react';
import backstageBg from '../assets/images/event_backstage.png';

const weddingRoles = [
    "Hospitality", "Logistics", "Technical Coordination",
    "Production", "Food & Beverages", "Groom Shadow", "Show Flow Management"
];

const corporateRoles = [
    "Hospitality", "Registration Desk", "Logistics Coordination",
    "Backstage Management", "Celebrity Handling",
    "Mic Passing", "Production Support"
];

const EventExperience = () => {
    return (
        <section id="event" className="section container" style={{ minHeight: '100vh', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, right: '-5%', width: '400px', height: '100%', background: 'linear-gradient(to bottom, rgba(245, 208, 97, 0.15), transparent)', filter: 'blur(60px)', zIndex: -1, pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', top: '20%', right: '20%', width: '400px', height: '400px', background: 'radial-gradient(var(--event-glow), transparent 60%)', opacity: 0.15, zIndex: -1, pointerEvents: 'none' }} />

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                style={{ textAlign: 'center', marginBottom: '5rem' }}
            >
                <span className="text-event" style={{ fontSize: '1rem', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>The Coordinator</span>
                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, margin: '1rem 0' }}>
                    Event Operations
                </h2>
                <div style={{ width: '80px', height: '4px', background: 'var(--event-primary)', margin: '0 auto', boxShadow: '0 0 15px var(--event-glow)' }} />
            </motion.div>

            <div className="grid-2" style={{ gap: '3rem' }}>
                {/* Wedding Events */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="glass-event hover-glow-event"
                    style={{ padding: '3.5rem', borderRadius: '24px', borderTop: '4px solid var(--event-primary)', overflow: 'hidden', position: 'relative' }}
                >
                    {/* Subtle Background Image Overlay for Texture */}
                    <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${backstageBg})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.05, mixBlendMode: 'luminosity' }} />

                    <div style={{ position: 'relative', zIndex: 10 }}>
                        <div style={{ marginBottom: '2.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '0.5rem' }}>
                                <Ticket size={32} className="text-event" />
                                <h3 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff' }}>Wedding Events</h3>
                            </div>
                            <p className="text-event" style={{ fontSize: '1.2rem', fontWeight: 600, letterSpacing: '1px' }}>40+ Weddings Managed</p>
                        </div>

                        <h4 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Departments Handled</h4>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            {weddingRoles.map((role, idx) => (
                                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '1.15rem', color: '#e2e8f0' }}>
                                    <CheckCircle2 size={24} className="text-event" />
                                    <span>{role}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>

                {/* Corporate Events */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="glass-event hover-glow-event"
                    style={{ padding: '3.5rem', borderRadius: '24px', borderTop: '4px solid var(--event-secondary)', overflow: 'hidden', position: 'relative' }}
                >
                    <div style={{ position: 'relative', zIndex: 10 }}>
                        <div style={{ marginBottom: '2.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.5rem', color: '#fff' }}>Corporate Events</h3>
                            <p className="text-event" style={{ fontSize: '1.2rem', fontWeight: 600, letterSpacing: '1px', color: 'var(--event-secondary)' }}>High-Stakes Coordination</p>
                        </div>

                        <h4 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Responsibilities Handled</h4>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            {corporateRoles.map((role, idx) => (
                                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '1.15rem', color: '#e2e8f0' }}>
                                    <CheckCircle2 size={24} style={{ color: 'var(--event-secondary)' }} />
                                    <span>{role}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default EventExperience;
