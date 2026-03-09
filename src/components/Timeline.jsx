import React from 'react';
import { motion } from 'framer-motion';

const timelineData = [
    { year: "2018", title: "School Education", desc: "Built foundational analytical skills." },
    { year: "2020", title: "Higher Secondary Education", desc: "Deepened focus on mathematics and logic." },
    { year: "2022", title: "Started Engineering in AI & ML", desc: "Began formal education in Computer Science." },
    { year: "2023", title: "First Web and AI Projects", desc: "Developed initial digital tools and machine learning models." },
    { year: "2023", title: "Entered Event Industry", desc: "Started managing ground operations and backstage logistics." },
    { year: "2024", title: "Managed 40+ Weddings", desc: "Scaled operational experience handling high-stakes luxury events." },
    { year: "2025", title: "Built AI and Platform Projects", desc: "Launched FIXMATE-hub, Sign Language Identifier, and more." },
    { year: "Future", title: "Startup Vision", desc: "Building scalable digital platforms solving real-world problems." }
];

const Timeline = () => {
    return (
        <section id="timeline" className="section container" style={{ minHeight: '100vh', position: 'relative' }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                style={{ textAlign: 'center', marginBottom: '4rem' }}
            >
                <span style={{ fontSize: '1rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>The Path</span>
                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, margin: '1rem 0' }}>
                    Journey Timeline
                </h2>
                <div style={{ width: '80px', height: '4px', background: 'linear-gradient(to right, var(--tech-primary), #fff)', margin: '0 auto' }} />
            </motion.div>

            <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
                {/* Center Line */}
                <div style={{
                    position: 'absolute', left: '50%', top: 0, bottom: 0,
                    width: '2px', background: 'rgba(255,255,255,0.1)',
                    transform: 'translateX(-50%)'
                }} />

                {timelineData.map((item, index) => {
                    const isTech = index % 2 === 0;
                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{
                                display: 'flex',
                                justifyContent: index % 2 === 0 ? 'flex-end' : 'flex-start',
                                paddingLeft: index % 2 === 0 ? 0 : '50%',
                                paddingRight: index % 2 === 0 ? '50%' : 0,
                                position: 'relative',
                                marginBottom: '4rem'
                            }}
                        >
                            {/* Dot */}
                            <div style={{
                                position: 'absolute', left: '50%', top: '24px',
                                width: '16px', height: '16px', borderRadius: '50%',
                                background: isTech ? 'var(--tech-primary)' : 'var(--event-primary)',
                                boxShadow: `0 0 10px ${isTech ? 'var(--tech-glow)' : 'var(--event-glow)'}`,
                                transform: 'translate(-50%, -50%)',
                                zIndex: 2
                            }} />

                            {/* Content Card */}
                            <div
                                className={isTech ? "glass-tech" : "glass-event"}
                                style={{
                                    width: '90%',
                                    padding: '2rem',
                                    borderRadius: '16px',
                                    position: 'relative',
                                    marginLeft: index % 2 !== 0 ? '2rem' : 0,
                                    marginRight: index % 2 === 0 ? '2rem' : 0,
                                }}
                            >
                                <div style={{
                                    fontSize: '1.2rem', fontWeight: 800,
                                    color: isTech ? 'var(--tech-primary)' : 'var(--event-primary)',
                                    marginBottom: '0.5rem', letterSpacing: '1px'
                                }}>{item.year}</div>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>{item.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </section>
    );
};

export default Timeline;
