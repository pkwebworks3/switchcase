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
            <div className="app">
                <Header />
                <Converter onCaseRequest={setPendingCase} pendingCase={pendingCase} />
                <Footer />
            </div>
        </>
    );
}

export default App;