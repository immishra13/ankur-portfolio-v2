import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles } from 'lucide-react';
import avatarImg from '../assets/images/immishra_avatar.png'; // Generated avatar

const QA_DATABASE = {
    "projects": "Ankur has built several AI and web platforms. His top projects include FIXMATE-hub (React.js), Personality Detection AI (Python/XGBoost), Sign Language Identifier (Computer Vision), and All In One Medicare. You can find them in the 'Tech Projects' section.",
    "ai": "Ankur specializes in AI & Machine Learning. He's trained models using YOLO for object detection, XGBoost for personality detection, and Kaggle datasets for sign language computer vision.",
    "events": "Ankur is a seasoned Event Operations Specialist. He has handled responsibilities across over 40 high-stakes weddings and corporate events. He handles Hospitality, Logistics, Stage Coordination, and Show Flow Management.",
    "wedding": "In the Wedding industry, Ankur handles Production, Groom Shadow, Logistics, Technical Coordination, and Hospitality. He's managed over 40 events.",
    "contact": "You can reach Ankur via email at ankurkrishnamishra@gmail.com, call him at +91 8169884301, or use the contact form at the bottom of the page.",
    "skills": "Ankur's skills are divided into two worlds. Tech: React, Python, Machine Learning, Firebase, MySQL, Node.js, Computer Vision. Events: Operations, Logistics, Hospitality, Artist Handling.",
    "about": "Ankur Kumar Mishra is a unique synthesis: a Computer Science Engineering student (AI & ML) who builds intelligent digital systems, while simultaneously operating as an Event Operations Specialist managing real-world physical events.",
    "default": "I'm immishra, Ankur's AI assistant. You can ask me about his tech projects, AI models, event experience, skills, or how to contact him!"
};

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isThinking, setIsThinking] = useState(false);
    const [messages, setMessages] = useState([
        { type: 'bot', text: 'Hi! I am immishra, Ankur\'s AI Assistant. Ask me anything about his projects, event experience, or skills!' }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isThinking]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { type: 'user', text: userMsg }]);
        setInput('');
        setIsThinking(true);

        // Simulate AI thinking and response
        setTimeout(() => {
            const lowerMsg = userMsg.toLowerCase();
            let response = QA_DATABASE["default"];

            if (lowerMsg.includes('project') || lowerMsg.includes('fixmate') || lowerMsg.includes('apps')) {
                response = QA_DATABASE["projects"];
            } else if (lowerMsg.includes('ai') || lowerMsg.includes('machine learning') || lowerMsg.includes('python')) {
                response = QA_DATABASE["ai"];
            } else if (lowerMsg.includes('event') || lowerMsg.includes('corporate') || lowerMsg.includes('management')) {
                response = QA_DATABASE["events"];
            } else if (lowerMsg.includes('wedding')) {
                response = QA_DATABASE["wedding"];
            } else if (lowerMsg.includes('contact') || lowerMsg.includes('email') || lowerMsg.includes('phone') || lowerMsg.includes('hire')) {
                response = QA_DATABASE["contact"];
            } else if (lowerMsg.includes('skill') || lowerMsg.includes('tech stack') || lowerMsg.includes('technologies')) {
                response = QA_DATABASE["skills"];
            } else if (lowerMsg.includes('about') || lowerMsg.includes('who is')) {
                response = QA_DATABASE["about"];
            }

            setMessages(prev => [...prev, { type: 'bot', text: response }]);
            setIsThinking(false);
        }, 1200); // Slightly longer for the Gemini thinking effect
    };

    return (
        <>
            {/* Floating Action Button */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(true)}
                style={{
                    position: 'fixed', bottom: '30px', right: '30px',
                    width: '64px', height: '64px', borderRadius: '50%',
                    background: 'transparent',
                    border: 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', zIndex: 999, padding: 0,
                    boxShadow: '0 0 25px rgba(0, 240, 255, 0.4)',
                    overflow: 'hidden'
                }}
            >
                {/* Glowing ring animation */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                    style={{
                        position: 'absolute', inset: '-2px',
                        background: 'conic-gradient(from 0deg, var(--tech-primary), var(--event-secondary), var(--tech-primary))',
                        zIndex: -1, borderRadius: '50%'
                    }}
                />
                <img src={avatarImg} alt="immishra Assistant" style={{
                    width: '95%', height: '95%', borderRadius: '50%', objectFit: 'cover',
                    border: '2px solid #000'
                }} />
            </motion.button>

            {/* Chatbot Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            position: 'fixed', bottom: '110px', right: '30px',
                            width: '380px', height: '550px', borderRadius: '24px',
                            background: '#0a0a0f', // deep dark background like Gemini
                            border: '1px solid rgba(255,255,255,0.08)',
                            overflow: 'hidden', zIndex: 1000, display: 'flex', flexDirection: 'column',
                            boxShadow: '0 20px 50px rgba(0,0,0,0.9), 0 0 40px rgba(0,240,255,0.05)'
                        }}
                    >
                        {/* Header */}
                        <div style={{
                            padding: '16px 20px',
                            background: 'linear-gradient(180deg, rgba(25, 25, 30, 0.8) 0%, rgba(10, 10, 15, 0) 100%)',
                            borderBottom: '1px solid rgba(255,255,255,0.05)',
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            backdropFilter: 'blur(10px)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <img src={avatarImg} alt="immishra" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--text-secondary)' }} />
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', margin: 0, color: '#fff', fontWeight: 600, letterSpacing: '0.5px' }}>immishra<span style={{ color: 'var(--tech-primary)' }}>.ai</span></h3>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '50%', transition: 'background 0.2s' }}
                                onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                                onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="chat-scroll" style={{
                            flex: 1, padding: '24px 20px', overflowY: 'auto',
                            display: 'flex', flexDirection: 'column', gap: '20px'
                        }}>
                            {messages.map((msg, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    key={idx}
                                    style={{
                                        maxWidth: '85%', padding: '14px 18px',
                                        alignSelf: msg.type === 'user' ? 'flex-end' : 'flex-start',
                                        background: msg.type === 'user' ? 'linear-gradient(135deg, rgba(20,25,35,0.9) 0%, rgba(25,35,50,0.8) 100%)' : 'transparent',
                                        color: msg.type === 'user' ? '#fff' : '#e2e8f0',
                                        border: msg.type === 'user' ? '1px solid rgba(0, 240, 255, 0.1)' : 'none',
                                        borderRadius: msg.type === 'user' ? '20px 20px 4px 20px' : '0 20px 20px 20px',
                                        fontSize: '0.98rem', lineHeight: 1.6,
                                        display: 'flex', gap: '12px'
                                    }}
                                >
                                    {msg.type === 'bot' && (
                                        <div style={{ minWidth: '28px', height: '28px', marginTop: '2px' }}>
                                            <Sparkles size={20} color="var(--tech-primary)" />
                                        </div>
                                    )}
                                    <div style={{ wordBreak: 'break-word' }}>
                                        {msg.text}
                                    </div>
                                </motion.div>
                            ))}

                            {/* Thinking animation skeleton */}
                            {isThinking && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    style={{
                                        alignSelf: 'flex-start',
                                        display: 'flex', gap: '12px', padding: '0 18px'
                                    }}
                                >
                                    <div style={{ minWidth: '28px', height: '28px', marginTop: '2px' }}>
                                        <Sparkles size={20} color="var(--text-muted)" />
                                    </div>
                                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                                        {[0, 1, 2].map((dot) => (
                                            <motion.div
                                                key={dot}
                                                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                                                transition={{ repeat: Infinity, duration: 1, delay: dot * 0.2 }}
                                                style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--tech-primary)' }}
                                            />
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} style={{ height: '10px' }} />
                        </div>

                        {/* Input Area */}
                        <div style={{ padding: '0 20px 20px 20px', background: 'transparent' }}>
                            <form
                                onSubmit={handleSend}
                                style={{
                                    display: 'flex', gap: '8px',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '24px',
                                    padding: '6px',
                                    transition: 'border 0.3s',
                                    alignItems: 'center'
                                }}
                                onFocus={e => e.currentTarget.style.borderColor = 'rgba(0, 240, 255, 0.4)'}
                                onBlur={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                            >
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Message immishra..."
                                    style={{
                                        flex: 1, padding: '10px 14px',
                                        background: 'transparent', color: '#fff',
                                        border: 'none', outline: 'none', fontSize: '0.95rem'
                                    }}
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim() || isThinking}
                                    style={{
                                        width: '40px', height: '40px', borderRadius: '50%',
                                        background: input.trim() ? '#fff' : 'rgba(255,255,255,0.08)',
                                        border: 'none',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        cursor: input.trim() && !isThinking ? 'pointer' : 'default',
                                        color: input.trim() ? '#000' : 'var(--text-muted)',
                                        transition: 'all 0.3s'
                                    }}
                                >
                                    <Send size={18} style={{ marginLeft: '2px', transform: input.trim() ? 'scale(1.1)' : 'scale(1)' }} />
                                </button>
                            </form>
                            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '12px', letterSpacing: '0.5px' }}>
                                immishra may display inaccurate info.
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Chatbot;
