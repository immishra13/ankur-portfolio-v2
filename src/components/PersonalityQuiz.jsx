import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, ChevronRight } from 'lucide-react';

const questions = [
    {
        question: "When faced with a complex problem, you prefer to:",
        options: [
            { text: "Break it down into logical data structures and algorithms.", type: "builder" },
            { text: "Rally the team to execute a coordinated, high-energy solution.", type: "coordinator" },
            { text: "Design a fast prototype and iterate quickly.", type: "visionary" }
        ]
    },
    {
        question: "In a high-pressure situation, you are the one who:",
        options: [
            { text: "Remains calm and manages the systems backing everything up.", type: "builder" },
            { text: "Directs people where to go and ensures flow isn't interrupted.", type: "coordinator" },
            { text: "Thinks creatively to pivot the entire strategy.", type: "visionary" }
        ]
    },
    {
        question: "Your ideal workspace is:",
        options: [
            { text: "A quiet room, dual monitors, and deep focus music.", type: "builder" },
            { text: "Backstage, with a headset on, managing real-time situations.", type: "coordinator" },
            { text: "A whiteboard covered in ambitious ideas and future features.", type: "visionary" }
        ]
    }
];

const results = {
    builder: {
        title: "The System Architect (Builder)",
        desc: "Like Ankur's 'Technology Builder' identity, you thrive on logic, structure, and engineering robust solutions. You build the foundations others rely on.",
        color: "var(--tech-primary)",
        gradient: "linear-gradient(135deg, rgba(0,240,255,0.2), transparent)"
    },
    coordinator: {
        title: "The Master Orchestrator (Coordinator)",
        desc: "Like Ankur's 'Event Operations' identity, you shine under pressure. You excel at managing logistics, leading teams, and turning chaos into flawless execution.",
        color: "var(--event-primary)",
        gradient: "linear-gradient(135deg, rgba(245,208,97,0.2), transparent)"
    },
    visionary: {
        title: "The Strategic Visionary",
        desc: "You see the big picture. You combine technical possibility with real-world application, constantly looking towards what to build next.",
        color: "#fff",
        gradient: "linear-gradient(135deg, rgba(255,255,255,0.2), transparent)"
    }
};

const PersonalityQuiz = () => {
    const [started, setStarted] = useState(false);
    const [currentQ, setCurrentQ] = useState(0);
    const [scores, setScores] = useState({ builder: 0, coordinator: 0, visionary: 0 });
    const [result, setResult] = useState(null);

    const handleAnswer = (type) => {
        setScores(prev => ({ ...prev, [type]: prev[type] + 1 }));

        if (currentQ < questions.length - 1) {
            setCurrentQ(prev => prev + 1);
        } else {
            // Calculate result
            const newScores = { ...scores, [type]: scores[type] + 1 };
            const maxType = Object.keys(newScores).reduce((a, b) => newScores[a] > newScores[b] ? a : b);
            setResult(maxType);
        }
    };

    const resetQuiz = () => {
        setStarted(false);
        setCurrentQ(0);
        setScores({ builder: 0, coordinator: 0, visionary: 0 });
        setResult(null);
    };

    return (
        <section className="section container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="glass"
                style={{ width: '100%', maxWidth: '800px', padding: '3rem', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}
            >
                <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', background: 'radial-gradient(rgba(0,240,255,0.1), transparent 70%)', zIndex: 0 }} />
                <div style={{ position: 'relative', zIndex: 10 }}>

                    <AnimatePresence mode="wait">
                        {!started ? (
                            <motion.div
                                key="start"
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                style={{ textAlign: 'center' }}
                            >
                                <BrainCircuit size={48} className="text-tech" style={{ margin: '0 auto 1.5rem auto' }} />
                                <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Which World Belongs To You?</h2>
                                <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '500px', margin: '0 auto 2.5rem auto' }}>
                                    A quick, 3-question AI-inspired test to see if your personality aligns more with building digital systems or orchestrating real-world events.
                                </p>
                                <button className="btn btn-tech" onClick={() => setStarted(true)}>
                                    Start Personality Quiz
                                </button>
                            </motion.div>

                        ) : !result ? (
                            <motion.div
                                key="question"
                                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                                    <span>Question {currentQ + 1} of {questions.length}</span>
                                    <div style={{ display: 'flex', gap: '5px' }}>
                                        {questions.map((_, i) => (
                                            <div key={i} style={{ width: '30px', height: '4px', background: i <= currentQ ? 'var(--tech-primary)' : '#333', borderRadius: '2px', transition: 'background 0.3s' }} />
                                        ))}
                                    </div>
                                </div>

                                <h3 style={{ fontSize: '1.8rem', fontWeight: 600, marginBottom: '2.5rem' }}>{questions[currentQ].question}</h3>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {questions[currentQ].options.map((option, idx) => (
                                        <motion.button
                                            key={idx}
                                            whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.05)' }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => handleAnswer(option.type)}
                                            style={{
                                                padding: '1.5rem', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)',
                                                borderRadius: '12px', color: '#fff', fontSize: '1.1rem', textAlign: 'left',
                                                cursor: 'pointer', transition: 'all 0.2s', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                            }}
                                        >
                                            {option.text}
                                            <ChevronRight size={20} style={{ opacity: 0.5 }} />
                                        </motion.button>
                                    ))}
                                </div>
                            </motion.div>

                        ) : (
                            <motion.div
                                key="result"
                                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                                style={{ textAlign: 'center' }}
                            >
                                <span style={{ fontSize: '1rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Your Result</span>

                                <div style={{
                                    margin: '2rem 0', padding: '3rem 2rem', borderRadius: '16px',
                                    background: results[result].gradient,
                                    border: `1px solid ${results[result].color}40`,
                                    boxShadow: `0 0 30px ${results[result].color}20`
                                }}>
                                    <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: results[result].color, marginBottom: '1rem' }}>
                                        {results[result].title}
                                    </h2>
                                    <p style={{ fontSize: '1.2rem', color: '#e2e8f0', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
                                        {results[result].desc}
                                    </p>
                                </div>

                                <button className="btn" onClick={resetQuiz} style={{ background: 'transparent', border: '1px solid #555', color: '#fff' }}>
                                    Retake Quiz
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                </div>
            </motion.div>
        </section>
    );
};

export default PersonalityQuiz;
