import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
    const [inWorkspace, setInWorkspace] = useState(false);

    return (
        <div className="app-container">
            <div className="noise-overlay" />
            <div className="dot-grid" />
            <div className="accent-line" />

            <div className="brand-header">
                MyGPT / Adaptive Intel Workspace
            </div>

            {/* Hero Landing Experience */}
            <div className={`hero-wrapper ${inWorkspace ? 'hidden' : ''}`}>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h1>Cognitive<br />Symmetry.</h1>
                    <p className="description">
                        A refined thinking workspace powered by adaptive intelligence.
                        Designed for those who seek clarity through conversation.
                    </p>

                    <button
                        className="enter-button"
                        onClick={() => setInWorkspace(true)}
                    >
                        Enter Workspace
                    </button>
                </motion.div>
            </div>

            {/* AI Workspace Panel */}
            <div className={`workspace-container ${inWorkspace ? 'active' : ''}`}>
                <AnimatePresence>
                    {inWorkspace && (
                        <motion.div
                            style={{ width: '100%', height: '100%' }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 1 }}
                        >
                            <iframe
                                src="https://cdn.botpress.cloud/webchat/v3.6/shareable.html?configUrl=https://files.bpcontent.cloud/2026/02/23/08/20260223080808-NKW4NRI4.json"
                                className="workspace-iframe"
                                title="Adaptive Intelligence Workspace"
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Minimal back action if needed, though product design suggested full immersion */}
                {inWorkspace && (
                    <button
                        onClick={() => setInWorkspace(false)}
                        style={{
                            position: 'absolute',
                            top: '1.5rem',
                            right: '2rem',
                            background: 'none',
                            border: 'none',
                            color: 'rgba(255,255,255,0.2)',
                            fontSize: '0.6rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.2em',
                            cursor: 'pointer',
                            zIndex: 100
                        }}
                    >
                        ← Close Workspace
                    </button>
                )}
            </div>

            <footer style={{
                position: 'absolute',
                bottom: '3rem',
                left: '5vw',
                fontSize: '0.6rem',
                color: 'rgba(255,255,255,0.2)',
                letterSpacing: '0.2em',
                textTransform: 'uppercase'
            }}>
                © 2026 Adaptive Intelligence Workspace
            </footer>
        </div>
    );
}
