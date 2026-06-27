import React, { useState } from 'react';
import Header from './components/Header';
import Converter from './components/Converter';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import './App.css';

function App() {
    const [pendingCase, setPendingCase] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    return (
        <>
            {isLoading && <LoadingScreen onFinished={() => setIsLoading(false)} />}
            
            <div className="unsupported-device">
                <div className="unsupported-card">
                    <div className="unsupported-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                            <line x1="8" y1="21" x2="16" y2="21"/>
                            <line x1="12" y1="17" x2="12" y2="21"/>
                        </svg>
                    </div>
                    <h2>Unsupported Device</h2>
                    <p>This web application is supported only on <strong>Tablet and PC</strong> screens. Please switch to a larger display.</p>
                </div>
            </div>

            <div className="app">
                <Header />
                <Converter onCaseRequest={setPendingCase} pendingCase={pendingCase} />
                <Footer />
            </div>
        </>
    );
}

export default App;