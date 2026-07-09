import { useState, useEffect, useRef } from 'react';
import { useTextConverter } from './useTextConverter';
import ButtonsPanel from './ButtonsPanel';

/* ── inline SVGs ── */
const CopyIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2"/>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
);

const CheckIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"/>
    </svg>
);

const TrashIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6"/>
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
        <path d="M10 11v6M14 11v6"/>
        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
    </svg>
);

const PlusIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"/>
        <line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
);

const DownloadIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
    </svg>
);

const SpeakIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
    </svg>
);

const MuteIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <line x1="23" y1="9" x2="17" y2="15"/>
        <line x1="17" y1="9" x2="23" y2="15"/>
    </svg>
);

function Converter() {
    const [inputText, setInputText] = useState('');
    const [result, setResult]       = useState('');
    const [copied, setCopied]       = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isDragOver, setIsDragOver] = useState(false);
    const [activeTab, setActiveTab]   = useState('input');
    const fileInputRef = useRef(null);
    const { convertText }           = useTextConverter();

    useEffect(() => {
        return () => {
            window.speechSynthesis.cancel();
        };
    }, []);

    const handleConvert = (caseType) => {
        if (inputText.trim()) {
            setResult(convertText(inputText, caseType));
            // Automatically switch view to output tab on mobile screens
            setActiveTab('output');
        }
    };

    const handleCopy = () => {
        if (!result) return;
        navigator.clipboard.writeText(result).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        });
    };

    const handleReset = () => {
        setInputText('');
        setResult('');
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    };

    const handleDownload = () => {
        if (!result) return;
        const element = document.createElement("a");
        const file = new Blob([result], { type: 'text/plain;charset=utf-8' });
        element.href = URL.createObjectURL(file);
        element.download = "converted-text.txt";
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const handleSpeak = () => {
        if (!result) return;
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }
        const utterance = new SpeechSynthesisUtterance(result);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        setIsSpeaking(true);
        window.speechSynthesis.speak(utterance);
    };

    // File Drag & Drop Handlers
    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            loadFile(files[0]);
        }
    };

    const handleFileSelect = (e) => {
        const files = e.target.files;
        if (files.length > 0) {
            loadFile(files[0]);
        }
    };

    const loadFile = (file) => {
        if (file.type !== "text/plain" && !file.name.endsWith('.txt')) {
            alert("Please upload a valid plain text (.txt) file.");
            return;
        }
        const reader = new FileReader();
        reader.onload = (e) => {
            setInputText(e.target.result);
        };
        reader.readAsText(file);
    };

    // Text Stats Calculation
    const getStats = (text) => {
        const charCount = text.length;
        const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
        const lineCount = text ? text.split(/\n/).length : 0;
        const sentenceCount = text.trim() ? text.split(/[.!?]+/).filter(s => s.trim().length > 0).length : 0;
        return { charCount, wordCount, lineCount, sentenceCount };
    };

    const inputStats = getStats(inputText);
    const outputStats = getStats(result);

    return (
        <div className="workspace-container">
            {/* Mobile Tab Switcher */}
            <div className="mobile-tabs">
                <button 
                    type="button"
                    className={`tab-btn ${activeTab === 'input' ? 'active' : ''}`}
                    onClick={() => setActiveTab('input')}
                >
                    Input Editor
                </button>
                <button 
                    type="button"
                    className={`tab-btn ${activeTab === 'actions' ? 'active' : ''}`}
                    onClick={() => setActiveTab('actions')}
                >
                    Casing Actions
                </button>
                <button 
                    type="button"
                    className={`tab-btn ${activeTab === 'output' ? 'active' : ''}`}
                    onClick={() => setActiveTab('output')}
                >
                    Output Workspace {result.trim() && <span className="tab-dot" />}
                </button>
            </div>

            <div className="split-panel">
                {/* ── LEFT PANE: Input Editor ── */}
                <div className={`pane pane-left ${activeTab === 'input' ? 'active-pane' : 'hidden-pane'}`}>
                    <div className="pane-label">
                        <span className="pane-dot" style={{ color: '#6366f1', background: '#6366f1' }} />
                        <span className="pane-label-text">Input Editor</span>
                        
                        <button 
                            type="button"
                            className="plus-btn"
                            onClick={() => fileInputRef.current.click()}
                            title="Upload text file (.txt)"
                            aria-label="Upload text file"
                        >
                            <PlusIcon />
                        </button>
                        
                        <span className="pane-count">{inputText.length} chars</span>
                    </div>

                    <div className="textarea-container">
                        <textarea
                            id="inputText"
                            className={isDragOver ? 'dragover' : ''}
                            placeholder="Type, paste, or drop your text file here…"
                            value={inputText}
                            onChange={e => setInputText(e.target.value)}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        />
                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            style={{ display: 'none' }} 
                            accept=".txt" 
                            onChange={handleFileSelect} 
                        />
                    </div>

                    {/* Stats Panel */}
                    <div className="stats-panel">
                        <div className="stat-item">
                            <span className="stat-value">{inputStats.charCount}</span>
                            <span className="stat-label">Chars</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">{inputStats.wordCount}</span>
                            <span className="stat-label">Words</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">{inputStats.lineCount}</span>
                            <span className="stat-label">Lines</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">{inputStats.sentenceCount}</span>
                            <span className="stat-label">Sentences</span>
                        </div>
                    </div>
                </div>

                {/* ── CENTER PANE: Casing Actions Panel ── */}
                <div className={`pane pane-center ${activeTab === 'actions' ? 'active-pane' : 'hidden-pane'}`}>
                    <ButtonsPanel onConvert={handleConvert} />
                </div>

                {/* ── RIGHT PANE: Output Workspace ── */}
                <div className={`pane pane-right ${activeTab === 'output' ? 'active-pane' : 'hidden-pane'}`}>
                    <div className="pane-label">
                        <span className="pane-dot" style={{ color: '#a855f7', background: '#a855f7' }} />
                        <span className="pane-label-text">Output Workspace</span>
                        <span className="pane-count">{result.length} chars</span>
                    </div>

                    <div className={`output-body${!result ? ' empty' : ''}`}>
                        {result || 'Your converted text will appear here…'}
                    </div>

                    {/* Stats Panel */}
                    <div className="stats-panel">
                        <div className="stat-item">
                            <span className="stat-value">{outputStats.charCount}</span>
                            <span className="stat-label">Chars</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">{outputStats.wordCount}</span>
                            <span className="stat-label">Words</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">{outputStats.lineCount}</span>
                            <span className="stat-label">Lines</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">{outputStats.sentenceCount}</span>
                            <span className="stat-label">Sentences</span>
                        </div>
                    </div>

                    <div className="output-bar">
                        <button
                            className={`action-btn action-btn-filled${copied ? ' success' : ''}`}
                            onClick={handleCopy}
                            disabled={!result || copied}
                            aria-label="Copy output"
                        >
                            {copied ? <CheckIcon /> : <CopyIcon />}
                            {copied ? 'Copied!' : 'Copy'}
                        </button>
                        <button
                            className="action-btn action-btn-outline"
                            onClick={handleSpeak}
                            disabled={!result}
                            aria-label={isSpeaking ? "Mute audio" : "Read text aloud"}
                        >
                            {isSpeaking ? <MuteIcon /> : <SpeakIcon />}
                            {isSpeaking ? 'Mute' : 'Speak'}
                        </button>
                        <button
                            className="action-btn action-btn-outline"
                            onClick={handleDownload}
                            disabled={!result}
                            aria-label="Download as text file"
                        >
                            <DownloadIcon />
                            Download
                        </button>
                        <button
                            className="action-btn action-btn-outline danger-hover"
                            onClick={handleReset}
                            aria-label="Clear all content"
                        >
                            <TrashIcon />
                            Clear
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Converter;