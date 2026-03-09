import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="section container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                style={{ textAlign: 'center', marginBottom: '5rem' }}
            >
                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900 }}>Get In Touch</h2>
                <div style={{ width: '80px', height: '4px', background: 'linear-gradient(to right, var(--tech-primary), var(--event-primary))', margin: '1rem auto 0' }} />
            </motion.div>

            <div className="grid-2">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 800 }}>Let's Build or Orchestrate.</h3>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '450px', lineHeight: 1.6 }}>
                        Whether you need a scalable digital system built from the ground up, or a complex real-world event managed to perfection, I'm here to help.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(0,240,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--tech-border)' }}>
                                <Mail className="text-tech" size={24} />
                            </div>
                            <div>
                                <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }}>Email</span>
                                <a href="mailto:ankurkrishnamishra@gmail.com" style={{ fontSize: '1.2rem', fontWeight: 600, color: '#fff', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color = 'var(--tech-primary)'} onMouseOut={e => e.target.style.color = '#fff'}>ankurkrishnamishra@gmail.com</a>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(245,208,97,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--event-border)' }}>
                                <Phone className="text-event" size={24} />
                            </div>
                            <div>
                                <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }}>Phone</span>
                                <a href="tel:+918169884301" style={{ fontSize: '1.2rem', fontWeight: 600, color: '#fff', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color = 'var(--event-primary)'} onMouseOut={e => e.target.style.color = '#fff'}>+91 8169884301</a>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '1rem' }}>
                            <a href="https://github.com/immishra13" target="_blank" rel="noreferrer" className="glass flex-center hover-glow-tech" style={{ width: '50px', height: '50px', borderRadius: '50%', color: '#fff' }}><Github size={20} /></a>
                            <a href="https://www.linkedin.com/in/ankur-krishna-mishra-923654235/?originalSubdomain=in" target="_blank" rel="noreferrer" className="glass flex-center hover-glow-event" style={{ width: '50px', height: '50px', borderRadius: '50%', color: '#fff' }}><Linkedin size={20} /></a>
                            {/* Instagram */}
                            <a href="https://www.instagram.com/ankurkrishnamishra" target="_blank" rel="noreferrer" className="glass flex-center" style={{ width: '50px', height: '50px', borderRadius: '50%', color: '#fff', transition: 'all 0.3s' }} onMouseOver={e => { e.currentTarget.style.boxShadow = '0 0 15px rgba(225, 48, 108, 0.6)'; e.currentTarget.style.color = '#e1306c'; }} onMouseOut={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.color = '#fff'; }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                </svg>
                            </a>
                            <a href="https://x.com/ankurmishra_13" target="_blank" rel="noreferrer" className="glass flex-center" style={{ width: '50px', height: '50px', borderRadius: '50%', color: '#fff', transition: 'all 0.3s' }} onMouseOver={e => { e.currentTarget.style.boxShadow = '0 0 15px #fff'; e.currentTarget.style.color = '#1da1f2'; }} onMouseOut={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.color = '#fff'; }}><Twitter size={20} /></a>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="glass"
                    style={{ padding: '3rem', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}
                >
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(to right, var(--tech-primary), var(--event-primary))' }} />
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Your Name</label>
                            <input type="text" placeholder="John Doe" style={{ padding: '15px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem', outline: 'none' }} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Email Address</label>
                            <input type="email" placeholder="john@example.com" style={{ padding: '15px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem', outline: 'none' }} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Message</label>
                            <textarea rows="4" placeholder="How can I help you?" style={{ padding: '15px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem', outline: 'none', resize: 'vertical' }}></textarea>
                        </div>
                        <button type="button" className="btn" style={{ background: 'linear-gradient(135deg, var(--tech-secondary), var(--event-secondary))', color: '#fff', marginTop: '1rem', border: 'none', display: 'flex', gap: '10px' }}>
                            Send Message <Send size={18} />
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
