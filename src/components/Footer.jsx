import React from 'react';

const GlobeIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
);

const InstagramIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
);

const TwitterIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
);

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-links">
                <a href="https://pkww.netlify.app" target="_blank" rel="noopener noreferrer" className="footer-link">
                    <GlobeIcon />
                    PK WebWorks
                </a>
                <span className="footer-divider">·</span>
                <a href="https://www.instagram.com/kirubha.exe" target="_blank" rel="noopener noreferrer" className="footer-link">
                    <InstagramIcon />
                    Instagram
                </a>
                <span className="footer-divider">·</span>
                <a href="https://x.com/kirubha_2009" target="_blank" rel="noopener noreferrer" className="footer-link">
                    <TwitterIcon />
                    Twitter&nbsp;/&nbsp;X
                </a>
                <span className="footer-divider">·</span>
                <span className="badge">v 1.0</span>
            </div>
            <p className="footer-copy">© 2025 Kirubhananthan Prakash</p>
        </footer>
    );
}

export default Footer;