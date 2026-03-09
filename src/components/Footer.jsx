import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            padding: '4rem 2rem',
            background: '#010103',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            textAlign: 'center'
        }}>
            <h2 style={{
                fontSize: '1.2rem',
                fontWeight: 600,
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color: 'var(--text-secondary)',
                marginBottom: '2rem'
            }}>
                Building Technology. Managing Experiences. Creating Impact.
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                &copy; {new Date().getFullYear()} Ankur Kumar Mishra. All rights reserved.
            </p>
        </footer>
    );
};

export default Footer;
