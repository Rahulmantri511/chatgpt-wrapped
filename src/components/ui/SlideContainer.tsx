'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ReactNode } from 'react';

interface SlideContainerProps {
    children: ReactNode;
    isActive: boolean;
    direction?: 'left' | 'right';
    gradient?: string;
}

const slideVariants = {
    enter: (direction: 'left' | 'right') => ({
        x: direction === 'right' ? 300 : -300,
        opacity: 0,
        scale: 0.9,
    }),
    center: {
        x: 0,
        opacity: 1,
        scale: 1,
    },
    exit: (direction: 'left' | 'right') => ({
        x: direction === 'right' ? -300 : 300,
        opacity: 0,
        scale: 0.9,
    }),
};

export default function SlideContainer({
    children,
    isActive,
    direction = 'right',
    gradient,
}: SlideContainerProps) {
    return (
        <AnimatePresence mode="wait" custom={direction}>
            {isActive && (
                <motion.div
                    key="slide"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                        x: { type: 'spring', stiffness: 300, damping: 30 },
                        opacity: { duration: 0.3 },
                        scale: { duration: 0.3 },
                    }}
                    className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-12"
                    style={{
                        background: gradient || 'transparent',
                    }}
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
