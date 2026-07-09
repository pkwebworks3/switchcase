import { useState } from 'react';
import Header from './components/Header';
import Converter from './components/Converter';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import './App.css';

function App() {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <>
            {isLoading && <LoadingScreen onFinished={() => setIsLoading(false)} />}
            
            {/* Liquid glass floating background blobs */}
            <div className="liquid-bg">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>

            <div className="app">
                <Header />
                <main className="main-content">
                    <Converter />
                </main>
                <Footer />
            </div>
        </>
    );
}

export default App;