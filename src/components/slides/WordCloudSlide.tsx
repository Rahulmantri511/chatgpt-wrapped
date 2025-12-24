'use client';

import { motion } from 'framer-motion';
import { WordFrequency } from '@/lib/analytics';

interface WordCloudSlideProps {
    words: WordFrequency[];
}

export default function WordCloudSlide({ words }: WordCloudSlideProps) {
    const displayWords = words.slice(0, 40);

    return (
        <motion.div
            className="w-full max-w-5xl mx-auto px-6 h-full flex flex-col justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="text-center mb-16">
                <h2 className="text-headline text-white mb-2">Lexicon Analysis</h2>
                <p className="text-secondary font-light">The vocabulary that defined your year.</p>
            </div>

            <div className="relative flex flex-wrap justify-center items-center gap-x-6 gap-y-4 max-w-4xl mx-auto">
                {displayWords.map((word, index) => {
                    // Calculate font weight and opacity based on size/rank
                    const isTop = index < 5;
                    const opacity = Math.max(0.3, 1 - (index / displayWords.length) * 0.8);

                    return (
                        <motion.span
                            key={word.word}
                            className={`
                cursor-default transition-all duration-300 hover:text-white hover:opacity-100
                ${isTop ? 'text-white' : 'text-secondary'}
              `}
                            style={{
                                fontSize: `${Math.max(14, word.size * 0.8)}px`,
                                fontWeight: isTop ? 600 : 300,
                                opacity: isTop ? 1 : opacity,
                            }}
                            initial={{ opacity: 0, filter: 'blur(8px)' }}
                            animate={{ opacity: isTop ? 1 : opacity, filter: 'blur(0px)' }}
                            transition={{
                                delay: 0.2 + index * 0.02,
                                duration: 0.8,
                                ease: "easeOut"
                            }}
                            whileHover={{ scale: 1.1 }}
                        >
                            {word.word}
                        </motion.span>
                    );
                })}
            </div>

            {words[0] && (
                <motion.div
                    className="mt-16 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 1 }}
                >
                    <div className="inline-block border border-white/10 rounded-full px-6 py-2 bg-white/[0.02] backdrop-blur-sm">
                        <span className="text-sm text-secondary">
                            Most used: <span className="text-white font-medium">&ldquo;{words[0].word}&rdquo;</span> ({words[0].count} times)
                        </span>
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
}
