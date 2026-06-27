import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

function LoadingScreen({ onFinished }) {
    const [progress, setProgress] = useState(0);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        // Disable body scroll while loading to prevent layout interaction
        document.body.style.overflow = 'hidden';

        // Simulate progress increment for loading visual feedback
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setFadeOut(true);
                        setTimeout(() => {
                            document.body.style.overflow = '';
                            onFinished();
                        }, 500); // 500ms aligns with CSS fade-out transition duration
                    }, 300);
                    return 100;
                }
                // Semi-random increments for a natural flow
                const increment = Math.floor(Math.random() * 12) + 6;
                return Math.min(prev + increment, 100);
            });
        }, 80);

        return () => {
            clearInterval(interval);
            document.body.style.overflow = '';
        };
    }, [onFinished]);

    return (
        <div className={`loading-screen ${fadeOut ? 'fade-out' : ''}`}>
            <div className="loading-content">
                <div className="logo-wrapper">
                    <img
                        src="/1x/Asset 1logowbg.png"
                        alt="SwitchCase Logo"
                        className="loading-logo"
                    />
                    <div className="logo-glow"></div>
                </div>
                
                <h1 className="loading-title">
                    Switch<span>Case</span>
                </h1>
                
                <p className="loading-subtitle">Preparing text workspace...</p>
                
                <div className="progress-container">
                    <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                </div>
                
                <span className="progress-text">{progress}%</span>
            </div>
            
            <div className="loading-footer">
                <span>Secure & Fast</span>
            </div>
        </div>
    );
}

export default LoadingScreen;
