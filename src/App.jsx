import React, { useState } from 'react';
import Header from './components/Header';
import Converter from './components/Converter';
import Footer from './components/Footer';
import './App.css';

function App() {
    const [pendingCase, setPendingCase] = useState(null);

    return (
        <div className="app">
            <Header />
            <Converter onCaseRequest={setPendingCase} pendingCase={pendingCase} />
            <Footer />
        </div>
    );
}

export default App;