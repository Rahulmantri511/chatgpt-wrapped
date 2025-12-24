'use client';

import { motion } from 'framer-motion';
import { TopicCount } from '@/lib/analytics';

interface TopTopicsSlideProps {
    topics: TopicCount[];
}

export default function TopTopicsSlide({ topics }: TopTopicsSlideProps) {
    const maxCount = topics[0]?.count || 1;
    const displayTopics = topics.slice(0, 5); // Focus on top 5 for cleaner UI

    return (
        <motion.div
            className="w-full max-w-4xl mx-auto px-6 flex flex-col h-full justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
        >
            <div className="mb-10 text-center">
                <motion.h2
                    className="text-headline mb-3 text-white"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    Core Focus Areas
                </motion.h2>
                <motion.p
                    className="text-secondary"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    The subjects that dominated your dialogue.
                </motion.p>
            </div>

            <div className="space-y-6">
                {displayTopics.map((topic, index) => (
                    <motion.div
                        key={topic.topic}
                        className="group relative"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                    >
                        <div className="flex items-center justify-between mb-2 z-10 relative">
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-mono text-white/30">0{index + 1}</span>
                                <span className="text-xl font-medium text-white/90 group-hover:text-white transition-colors">
                                    {topic.topic}
                                </span>
                            </div>
                            <span className="text-secondary text-sm font-mono">
                                {topic.percentage}%
                            </span>
                        </div>

                        {/* Premium Progress Bar */}
                        <div className="h-[2px] w-full bg-white/5 overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                                initial={{ width: 0 }}
                                animate={{ width: `${(topic.count / maxCount) * 100}%` }}
                                transition={{ duration: 1.5, delay: 0.5 + index * 0.1, ease: "circOut" }}
                            />
                        </div>

                        {/* Hover Glow */}
                        <div
                            className="absolute -inset-4 bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg -z-10"
                        />
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
