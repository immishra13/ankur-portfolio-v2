import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code, ArrowRight } from 'lucide-react';
import cvInterfaceBg from '../assets/images/cv_interface.png';

const projects = [
    {
        title: "FIXMATE-hub",
        tagline: "You need it, we fix it",
        description: "Service platform connecting users with technicians and repair professionals for household services.",
        tech: ["React.js", "Web Platform"],
        buttonText: "Visit Website",
        link: "https://www.fixmatehub.com"
    },
    {
        title: "Personality Detection AI",
        description: "AI personality prediction system using Big Five and MBTI datasets trained using the XGBoost machine learning algorithm. Includes React frontend with Firebase auth and an AI chatbot named Arjus.",
        tech: ["Python", "XGBoost", "React", "Firebase"],
        buttonText: "Contact to Access Project",
        link: "#contact"
    },
    {
        title: "Sign Language Identifier",
        description: "Computer vision system trained using Kaggle datasets to detect sign language gestures. Recognizes A-Z alphabet gestures and simple words using webcam detection.",
        tech: ["Python", "Computer Vision", "React", "Firebase"],
        buttonText: "Contact to Access Project",
        link: "#contact",
        bgImage: cvInterfaceBg // Attach generated image
    },
    {
        title: "Object Detection System",
        description: "Real-time object detection application using YOLO deep learning architecture. Integrated with React to detect objects via camera feed with bounding boxes and labels.",
        tech: ["YOLO", "Deep Learning", "React"],
        buttonText: "Contact to Access Project",
        link: "#contact",
        bgImage: cvInterfaceBg // Attach generated image
    },
    {
        title: "All In One Medicare",
        description: "Healthcare platform connecting patients, doctors and hospitals. Includes appointment booking, ambulance service and hospital bed tracking.",
        tech: ["React", "Node.js", "HealthTech"],
        buttonText: "Contact to Access Project",
        link: "#contact"
    },
    {
        title: "Society Management System",
        description: "Administrative system built with Blazor and MySQL to manage residential society records and data.",
        tech: ["Blazor", "C#", "MySQL"],
        buttonText: "Contact to Access Project",
        link: "#contact"
    }
];

const TechProjects = () => {
    return (
        <section id="tech" className="section container" style={{ minHeight: '100vh', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '10%', left: '-5%', width: '600px', height: '600px', background: 'radial-gradient(var(--tech-glow), transparent 60%)', opacity: 0.1, zIndex: -1, pointerEvents: 'none' }} />

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                style={{ textAlign: 'center', marginBottom: '5rem' }}
            >
                <span className="text-tech" style={{ fontSize: '1rem', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>The Builder</span>
                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, margin: '1rem 0' }}>
                    Tech Projects
                </h2>
                <div style={{ width: '80px', height: '4px', background: 'var(--tech-primary)', margin: '0 auto', boxShadow: '0 0 15px var(--tech-glow)' }} />
            </motion.div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem' }}>
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="glass-tech hover-glow-tech"
                        style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}
                    >
                        {/* Image Box */}
                        <div style={{
                            width: '100%', height: '200px',
                            backgroundColor: 'rgba(0, 15, 30, 0.8)',
                            borderRadius: '12px', marginBottom: '1.5rem',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            border: '1px solid var(--tech-border)',
                            overflow: 'hidden', position: 'relative'
                        }}>
                            {project.bgImage ? (
                                <div style={{
                                    position: 'absolute', inset: 0,
                                    backgroundImage: `url(${project.bgImage})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    filter: 'brightness(0.7)'
                                }} />
                            ) : (
                                <Code size={48} className="text-tech" style={{ opacity: 0.3 }} />
                            )}
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0, 10, 30, 1), transparent)' }} />
                        </div>

                        <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem', color: '#fff', letterSpacing: '1px' }}>{project.title}</h3>
                        {project.tagline && <p className="text-tech" style={{ fontSize: '1rem', marginBottom: '1rem', fontWeight: 600 }}>"{project.tagline}"</p>}

                        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1, lineHeight: 1.6 }}>
                            {project.description}
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '2.5rem' }}>
                            {project.tech.map((tech, i) => (
                                <span key={i} style={{
                                    fontSize: '0.85rem', padding: '6px 16px',
                                    borderRadius: '20px', background: 'rgba(0, 240, 255, 0.08)',
                                    border: '1px solid rgba(0, 240, 255, 0.3)', color: 'var(--tech-primary)',
                                    fontWeight: 600, letterSpacing: '0.5px'
                                }}>
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <a
                            href={project.link}
                            target={project.link.startsWith('http') ? "_blank" : "_self"}
                            rel="noreferrer"
                            className="btn btn-tech"
                            style={{ width: '100%', display: 'flex', gap: '8px', alignItems: 'center', marginTop: 'auto' }}
                        >
                            {project.buttonText}
                            {project.buttonText === "Visit Website" ? <ExternalLink size={18} /> : <ArrowRight size={18} />}
                        </a>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default TechProjects;
