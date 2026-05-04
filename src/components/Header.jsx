import React from 'react';

function Header() {
    return (
        <header className="header">
            <div className="header-icon">
                {/* Aa icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <text x="2" y="18" fontSize="16" fontWeight="bold" fill="#fff" fontFamily="Inter,sans-serif">Aa</text>
                </svg>
            </div>
            <span className="header-name">
                Switch<span>Case</span>
            </span>
        </header>
    );
}

export default Header;