import React from 'react';
import { motion } from 'framer-motion';

const techSkills = [
    "React", "Python", "Machine Learning", "Firebase",
    "MySQL", "Node.js", "Computer Vision", "AI Model Training"
];

const eventSkills = [
    "Event Operations", "Logistics Management", "Guest Hospitality",
    "Stage Coordination", "Backstage Operations", "Artist Handling",
    "Show Flow Management"
];

const Skills = () => {
    return (
        <section id="skills" className="section container" style={{ minHeight: '80vh', position: 'relative' }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                style={{ textAlign: 'center', marginBottom: '5rem' }}
            >
                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900 }}>Capabilities</h2>
                <div style={{ width: '80px', height: '4px', background: 'linear-gradient(to right, var(--tech-primary), var(--event-primary))', margin: '1rem auto 0' }} />
            </motion.div>

            <div className="grid-2" style={{ gap: '4rem' }}>
                {/* Technology Skills */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h3 className="text-tech" style={{ fontSize: '2rem', marginBottom: '2.5rem', fontWeight: 800, textAlign: 'center', letterSpacing: '1px' }}>Technology Skills</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem', justifyContent: 'center' }}>
                        {techSkills.map((skill, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05, boxShadow: '0 0 20px var(--tech-glow)', borderColor: 'rgba(0, 240, 255, 0.6)' }}
                                className="glass-tech hover-glow-tech"
                                style={{ padding: '16px 28px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 600, cursor: 'default', transition: 'all 0.3s' }}
                            >
                                {skill}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Event Skills */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <h3 className="text-event" style={{ fontSize: '2rem', marginBottom: '2.5rem', fontWeight: 800, textAlign: 'center', letterSpacing: '1px' }}>Event Skills</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem', justifyContent: 'center' }}>
                        {eventSkills.map((skill, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05, boxShadow: '0 0 20px var(--event-glow)', borderColor: 'rgba(245, 208, 97, 0.6)' }}
                                className="glass-event hover-glow-event"
                                style={{ padding: '16px 28px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 600, cursor: 'default', transition: 'all 0.3s' }}
                            >
                                {skill}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
