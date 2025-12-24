'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface AnimatedCounterProps {
    value: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    className?: string;
    decimals?: number;
}

export default function AnimatedCounter({
    value,
    duration = 2,
    prefix = '',
    suffix = '',
    className = '',
    decimals = 0,
}: AnimatedCounterProps) {
    const [displayValue, setDisplayValue] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;

        const startTime = Date.now();
        const endValue = value;

        const updateCounter = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / (duration * 1000), 1);

            // Easing function for smooth animation
            const easeOutExpo = 1 - Math.pow(2, -10 * progress);
            const currentValue = endValue * easeOutExpo;

            setDisplayValue(currentValue);

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                setDisplayValue(endValue);
            }
        };

        requestAnimationFrame(updateCounter);
    }, [value, duration, isInView]);

    const formattedValue = decimals > 0
        ? displayValue.toFixed(decimals)
        : Math.floor(displayValue).toLocaleString();

    return (
        <motion.span
            ref={ref}
            className={className}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
        >
            {prefix}{formattedValue}{suffix}
        </motion.span>
    );
}
