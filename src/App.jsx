import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

export default function App() {
    const handleStart = () => {
        if (window.botpress) {
            window.botpress.open();
        }
    };

    return (
        <div className="app-container">
            <div className="noise-overlay" />

            <nav className="branding">
                <span>MYGPT / ADAPTIVE INTEL</span>
            </nav>

            <main className="hero-section">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h1>Intelligence,<br />Refined.</h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 1.5 }}
                    >
                        A high-fidelity conversational workspace designed for clarity,
                        depth, and intentional interaction. Elevate your cognitive flow.
                    </motion.p>

                    <div className="cta-container">
                        <motion.button
                            className="start-btn"
                            onClick={handleStart}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2, duration: 1 }}
                        >
                            Begin Session <FiArrowRight style={{ marginLeft: '10px' }} />
                        </motion.button>
                    </div>
                </motion.div>
            </main>

            <footer style={{ padding: '3rem 8vw', fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                © 2026 MyGPT — All Rights Reserved.
            </footer>
        </div>
    );
}
