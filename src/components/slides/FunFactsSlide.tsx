'use client';

import { motion } from 'framer-motion';

interface FunFactsSlideProps {
    facts: string[];
    streaks: {
        longestStreak: number;
        currentStreak: number;
    };
}

export default function FunFactsSlide({ facts, streaks }: FunFactsSlideProps) {
    return (
        <motion.div
            className="w-full max-w-4xl mx-auto px-6 h-full flex flex-col justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="mb-12 border-l-2 border-white pl-6">
                <h2 className="text-headline text-white mb-2">Insights & Trivia</h2>
                <p className="text-secondary font-light">Notable patterns in your behavior.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {/* Streak Highlight - Minimalist Box */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="bg-white/[0.02] border border-white/10 p-8 flex flex-col justify-center items-center text-center group"
                >
                    <div className="text-xs text-secondary uppercase tracking-widest mb-4">Longest Streak</div>
                    <div className="text-6xl font-light text-white mb-2 group-hover:scale-110 transition-transform duration-500">{streaks.longestStreak}</div>
                    <div className="text-sm text-white/40">Consecutive Days</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="bg-white/[0.02] border border-white/10 p-8 flex flex-col justify-center items-center text-center group"
                >
                    <div className="text-xs text-secondary uppercase tracking-widest mb-4">Current Momentum</div>
                    <div className="text-6xl font-light text-white mb-2 group-hover:scale-110 transition-transform duration-500">{streaks.currentStreak}</div>
                    <div className="text-sm text-white/40">Active Days</div>
                </motion.div>
            </div>

            <div className="space-y-4">
                {facts.map((fact, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-center gap-4 text-lg font-light text-white/80"
                    >
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full shrink-0" />
                        <p>{fact.replace(/[^\x00-\x7F]/g, "")}</p>
                        {/* Removing emojis from text for cleaner look, handled carefully */}
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
