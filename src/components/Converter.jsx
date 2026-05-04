import React, { useState, useEffect } from 'react';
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

function Converter({ onCaseRequest, pendingCase }) {
    const [inputText, setInputText] = useState('');
    const [result, setResult]       = useState('');
    const [copied, setCopied]       = useState(false);
    const { convertText }           = useTextConverter();

    useEffect(() => {
        if (pendingCase && inputText.trim()) {
            setResult(convertText(inputText, pendingCase));
            onCaseRequest(null);
        }
    }, [pendingCase]);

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
        onCaseRequest && onCaseRequest(null);
    };

    return (
        <div className="split-panel">

            {/* ── LEFT PANE: textarea + buttons grid ── */}
            <div className="pane pane-left">
                <div className="pane-label">
                    <span className="pane-dot" style={{ background: '#4f6ef7' }} />
                    <span className="pane-label-text">Input</span>
                    <span className="pane-count">{inputText.length} chars</span>
                </div>

                <textarea
                    id="inputText"
                    placeholder="Type or paste your text here…"
                    value={inputText}
                    onChange={e => setInputText(e.target.value)}
                />

                {/* Buttons grid lives at the bottom of the left pane */}
                <ButtonsPanel onConvert={onCaseRequest} />
            </div>

            {/* ── RIGHT PANE: output ── */}
            <div className="pane pane-right">
                <div className="pane-label">
                    <span className="pane-dot" style={{ background: '#34d399' }} />
                    <span className="pane-label-text">Output</span>
                    <span className="pane-count">{result.length} chars</span>
                </div>

                <div className={`output-body${!result ? ' empty' : ''}`}>
                    {result || 'Your converted text will appear here…'}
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
                        onClick={handleReset}
                        aria-label="Reset"
                    >
                        <TrashIcon />
                        Reset
                    </button>
                </div>
            </div>

        </div>
    );
}

export default Converter;