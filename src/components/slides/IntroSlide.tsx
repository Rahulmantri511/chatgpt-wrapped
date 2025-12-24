'use client';

import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
import { FaRobot, FaChevronDown } from 'react-icons/fa';
import { useEffect, useRef } from 'react';

interface IntroSlideProps {
    year: number;
    onNext?: () => void;
}

export default function IntroSlide({ year, onNext }: IntroSlideProps) {
    // Mouse parallax effect
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const onMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        mouseX.set(clientX / innerWidth - 0.5);
        mouseY.set(clientY / innerHeight - 0.5);
    };

    const x = useSpring(useTransform(mouseX, [-0.5, 0.5], [-20, 20]), { stiffness: 150, damping: 20 });
    const y = useSpring(useTransform(mouseY, [-0.5, 0.5], [-20, 20]), { stiffness: 150, damping: 20 });

    // Background shine effect
    const shineX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-100, 100]), { stiffness: 50, damping: 20 });
    const shineY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-100, 100]), { stiffness: 50, damping: 20 });

    return (
        <motion.div
            className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto px-4 relative z-10 w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            onMouseMove={onMouseMove}
        >
            {/* Sleek Logo Reveal with Parallax */}
            <motion.div
                className="mb-12 relative cursor-pointer group"
                initial={{ scale: 0.8, opacity: 0, filter: 'blur(20px)' }}
                animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                style={{ x, y }}
                whileHover={{ scale: 1.05 }}
            >
                <div className="w-32 h-32 rounded-3xl bg-black border border-white/10 flex items-center justify-center backdrop-blur-xl shadow-[0_0_50px_-12px_rgba(255,255,255,0.1)] relative overflow-hidden z-10">
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50" />
                    {/* Moving Shine inside logo */}
                    <motion.div
                        className="absolute inset-0 opacity-30 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                        style={{ x: shineX, y: shineY }}
                    />
                    <FaRobot className="text-5xl text-white/90 z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
                </div>

                {/* Glow behind logo */}
                <motion.div
                    className="absolute inset-0 bg-indigo-500/20 blur-[60px] -z-10 rounded-full"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
            </motion.div>

            {/* Typography with clean reveal */}
            <div className="overflow-hidden relative z-10">
                <motion.h1
                    className="text-display gradient-text mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40"
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                >
                    {year} Wrapped
                </motion.h1>
            </div>

            <motion.p
                className="text-xl md:text-2xl text-secondary font-light max-w-lg leading-relaxed mix-blend-screen"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            >
                A cinematic review of your<br />intellectual conversations.
            </motion.p>

            {/* Interactive Scroll Hint */}
            <motion.button
                onClick={onNext}
                className="absolute bottom-12 flex flex-col items-center gap-3 group cursor-pointer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/40 group-hover:text-white transition-colors duration-300">Start Exploring</span>
                <motion.div
                    className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/[0.02] backdrop-blur-sm group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <FaChevronDown className="text-white/60 group-hover:text-white text-sm" />
                </motion.div>
            </motion.button>
        </motion.div>
    );
}
