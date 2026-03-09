import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code, Mic } from 'lucide-react';
import techBg from '../assets/images/ai_dev_workspace.png';
import eventBg from '../assets/images/luxury_wedding_stage.png';

const Hero = () => {
    const containerRef = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Parallax effects
    const scaleImage = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
    const yTech = useTransform(scrollYProgress, [0, 1], [0, 150]);
    const yEvent = useTransform(scrollYProgress, [0, 1], [0, 250]);
    const opacityText = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            // 3D parallax calc
            setMousePosition({
                x: (e.clientX / window.innerWidth - 0.5) * 30, // px move
                y: (e.clientY / window.innerHeight - 0.5) * 30,
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div
            ref={containerRef}
            className="hero-container"
            style={{
                height: '100vh',
                width: '100%',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                background: '#000'
            }}
        >
            {/* Tech World Background */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: 0, left: 0, bottom: 0,
                    width: '50vw',
                    zIndex: 1,
                    y: yTech,
                    scale: scaleImage,
                    opacity: isHovering === 'event' ? 0.2 : 1,
                    transition: 'opacity 0.5s ease',
                    transform: `translate(${mousePosition.x * -1}px, ${mousePosition.y * -1}px)`
                }}
            >
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url(${techBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'right center',
                    filter: 'brightness(0.4) contrast(1.2)'
                }} />
                <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(90deg, rgba(0, 10, 30, 0.5) 0%, rgba(0,0,0,1) 100%)'
                }} />
            </motion.div>

            {/* Event World Background */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: 0, right: 0, bottom: 0,
                    width: '50vw',
                    zIndex: 1,
                    y: yEvent,
                    scale: scaleImage,
                    opacity: isHovering === 'tech' ? 0.2 : 1,
                    transition: 'opacity 0.5s ease',
                    transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
                }}
            >
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url(${eventBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'left center',
                    filter: 'brightness(0.6) contrast(1.3)'
                }} />
                <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(270deg, rgba(20, 5, 30, 0.4) 0%, rgba(0,0,0,1) 100%)'
                }} />

                {/* Central Split Line Glow */}
                <div style={{
                    position: 'absolute', top: 0, left: 0,
                    width: '2px', height: '100%',
                    background: 'linear-gradient(to bottom, rgba(0, 240, 255, 0), rgba(0, 240, 255, 0.8), rgba(245, 208, 97, 0.8), rgba(245, 208, 97, 0))',
                    boxShadow: '0 0 20px rgba(255, 255, 255, 0.5)'
                }} />
            </motion.div>

            {/* Overlay Content */}
            <motion.div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 10,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: opacityText
                }}
            >
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{ textAlign: 'center', marginBottom: '4rem', zIndex: 20 }}
                >
                    <h1 style={{
                        fontSize: 'clamp(3rem, 8vw, 6rem)',
                        fontWeight: 900,
                        letterSpacing: '2px',
                        marginBottom: '1rem',
                        background: 'linear-gradient(135deg, #ffffff 0%, #a0aab5 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        textShadow: '0 10px 30px rgba(0,0,0,0.8)'
                    }}>
                        ANKUR KUMAR MISHRA
                    </h1>
                    <p style={{
                        fontSize: 'clamp(1rem, 2vw, 1.5rem)',
                        color: '#e2e8f0',
                        letterSpacing: '2px',
                        maxWidth: '800px',
                        margin: '0 auto',
                        padding: '0 20px',
                        textShadow: '0 2px 10px rgba(0,0,0,0.9)'
                    }}>
                        Building Digital Systems & Managing Real-World Experiences
                    </p>
                </motion.div>

                <div style={{
                    display: 'flex',
                    gap: '2rem',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    padding: '0 20px',
                    zIndex: 20
                }}>
                    <motion.a
                        href="#tech"
                        initial={{ x: -40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        onMouseEnter={() => setIsHovering('tech')}
                        onMouseLeave={() => setIsHovering(null)}
                        className="btn btn-tech glass-tech"
                        style={{ padding: '16px 32px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '10px' }}
                    >
                        <Code size={20} />
                        Explore Tech Projects
                    </motion.a>

                    <motion.a
                        href="#event"
                        initial={{ x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        onMouseEnter={() => setIsHovering('event')}
                        onMouseLeave={() => setIsHovering(null)}
                        className="btn btn-event glass-event"
                        style={{ padding: '16px 32px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '10px' }}
                    >
                        <Mic size={20} />
                        Explore Event Experience
                    </motion.a>
                </div>
            </motion.div>

            {/* Down indicator */}
            <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                style={{
                    position: 'absolute',
                    bottom: '2rem',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 10,
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                    opacity: 0.7
                }}
            >
                <span style={{ fontSize: '0.8rem', letterSpacing: '3px', textTransform: 'uppercase' }}>Discover</span>
                <div style={{ width: '1px', height: '50px', background: 'linear-gradient(to bottom, #fff, transparent)' }} />
            </motion.div>
        </div>
    );
};

export default Hero;
