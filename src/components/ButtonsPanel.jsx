import { useState } from 'react';

const CASES = [
    {
        type: 'uppercase',
        label: 'UPPERCASE',
        icon: (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>
            </svg>
        ),
    },
    {
        type: 'lowercase',
        label: 'lowercase',
        icon: (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="16" r="4"/><path d="M15 12v8"/>
            </svg>
        ),
    },
    {
        type: 'sentencecase',
        label: 'Sentence case',
        icon: (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12h18M3 6h10M3 18h6"/>
            </svg>
        ),
    },
    {
        type: 'titlecase',
        label: 'Title Case',
        icon: (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="4 7 4 4 20 4 20 7"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="9" y1="20" x2="15" y2="20"/>
            </svg>
        ),
    },
    {
        type: 'togglecase',
        label: 'Toggle Case',
        icon: (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 4v16"/><path d="M7 4v16"/><path d="M3 8l4-4 4 4"/><path d="M13 20l4-4 4 4"/>
            </svg>
        ),
    },
    {
        type: 'snakecase',
        label: 'snake_case',
        icon: (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
            </svg>
        ),
    },
    {
        type: 'kebabcase',
        label: 'kebab-case',
        icon: (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><line x1="5" y1="7" x2="19" y2="7"/><line x1="5" y1="17" x2="19" y2="17"/>
            </svg>
        ),
    },
    {
        type: 'pascalcase',
        label: 'PascalCase',
        icon: (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h6a4 4 0 0 1 0 8H4V4z"/><path d="M4 12h7a4 4 0 0 1 0 8H4V12z"/>
            </svg>
        ),
    },
    {
        type: 'camelcase',
        label: 'camelCase',
        icon: (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 17a2 2 0 1 0 4 0V7a2 2 0 1 0-4 0"/><path d="M15 17a2 2 0 1 0 4 0v-6a2 2 0 1 0-4 0"/>
            </svg>
        ),
    },
    {
        type: 'capitalizedcase',
        label: 'Capitalized',
        icon: (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 20l5-16 5 16"/><path d="M6 16h12"/>
            </svg>
        ),
    },
    {
        type: 'alternatingcase',
        label: 'aLtErNaTiNg',
        icon: (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4l8 16 8-16"/><path d="M4 12h16"/>
            </svg>
        ),
    },
];

function ButtonsPanel({ onConvert }) {
    const [active, setActive] = useState(null);

    const handleClick = (type) => {
        setActive(type);
        onConvert && onConvert(type);
        setTimeout(() => setActive(null), 280);
    };

    return (
        <>
            <div className="pane-label">
                <span className="pane-dot" style={{ color: '#06b6d4', background: '#06b6d4' }} />
                <span className="pane-label-text">Convert Casing</span>
            </div>
            <div className="btns-vertical-stack">
                {CASES.map(({ type, label, icon }) => (
                    <button
                        key={type}
                        className={`case-btn${active === type ? ' flash' : ''}`}
                        onClick={() => handleClick(type)}
                        aria-label={`Convert to ${label}`}
                    >
                        <span className="btn-icon">{icon}</span>
                        <span className="btn-label">{label}</span>
                    </button>
                ))}
            </div>
        </>
    );
}

export default ButtonsPanel;