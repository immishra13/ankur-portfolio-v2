import React, { useEffect, useState } from 'react';
import { motion, animate, useMotionValue, useTransform } from 'framer-motion';

const Counter = ({ from, to, label, suffix = "", color }) => {
    const count = useMotionValue(from);
    const rounded = useTransform(count, (latest) => Math.round(latest) + suffix);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        if (inView) {
            const controls = animate(count, to, { duration: 2, ease: "easeOut" });
            return controls.stop;
        }
    }, [inView, count, to]);

    return (
        <motion.div
            onViewportEnter={() => setInView(true)}
            viewport={{ once: true, margin: "-50px" }}
            className="glass flex-center"
            style={{
                flexDirection: 'column',
                padding: '3rem 2rem',
                borderRadius: '20px',
                borderTop: `3px solid ${color}`,
                flex: 1,
                minWidth: '200px'
            }}
        >
            <motion.h3
                style={{
                    fontSize: '4rem',
                    fontWeight: 900,
                    color,
                    marginBottom: '0.5rem',
                    textShadow: `0 0 20px ${color}80`
                }}
            >
                {rounded}
            </motion.h3>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px', textAlign: 'center' }}>
                {label}
            </p>
        </motion.div>
    );
};

const Counters = () => {
    return (
        <section className="section container">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
                <Counter from={0} to={15} suffix="+" label="Projects Built" color="var(--tech-primary)" />
                <Counter from={0} to={60} suffix="+" label="Events Managed" color="var(--event-primary)" />
                <Counter from={0} to={20} suffix="+" label="Technologies Used" color="var(--tech-primary)" />
                <Counter from={0} to={4} label="Domains Worked In" color="var(--event-primary)" />
            </div>
        </section>
    );
};

export default Counters;
