'use client';

import { motion } from 'framer-motion';
import AnimatedCounter from '../ui/AnimatedCounter';

interface TotalStatsSlideProps {
    totalConversations: number;
    totalMessages: number;
    totalWords: number;
    daysActive: number;
}

const stats = [
    { key: 'conversations', label: 'Conversations', suffix: '' },
    { key: 'messages', label: 'Messages Sent', suffix: '' },
    { key: 'words', label: 'Words Generated', suffix: '', decimals: 0 },
    { key: 'days', label: 'Active Days', suffix: ' Days' },
];

export default function TotalStatsSlide({
    totalConversations,
    totalMessages,
    totalWords,
    daysActive,
}: TotalStatsSlideProps) {
    const values: Record<string, number> = {
        conversations: totalConversations,
        messages: totalMessages,
        words: totalWords,
        days: daysActive,
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 50, damping: 20 } }
    };

    return (
        <motion.div
            className="w-full max-w-5xl mx-auto px-6"
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
        >
            <motion.div variants={item} className="mb-12 text-center md:text-left">
                <h2 className="text-headline mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50">
                    The Volume of Thought
                </h2>
                <p className="text-secondary text-lg font-light">
                    Quantifying your curiosity over the past year.
                </p>
            </motion.div>

            {/* Bento Grid Layout */}
            <motion.div
                variants={container}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
            >
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.key}
                        variants={item}
                        className={`glass-card p-8 flex flex-col justify-between min-h-[200px] hover:bg-white/[0.02] transition-colors relative group
              ${i === 0 ? 'md:col-span-2 bg-gradient-to-br from-white/[0.03] to-transparent' : ''}
              ${i === 2 ? 'md:col-span-2' : ''}
            `}
                    >
                        {/* Subtle light effect on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[20px]" />

                        <div className="text-secondary text-sm font-medium tracking-wide uppercase opacity-70">
                            {stat.label}
                        </div>

                        <div className="mt-auto">
                            <AnimatedCounter
                                value={values[stat.key]}
                                className="text-5xl md:text-6xl font-light tracking-tight text-white block"
                                duration={2.5}
                                decimals={stat.decimals}
                                suffix={stat.suffix}
                            />
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
}
