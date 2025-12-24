'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
    value: number;
    maxValue: number;
    color?: string;
    delay?: number;
    label?: string;
    showPercentage?: boolean;
}

export default function ProgressBar({
    value,
    maxValue,
    color = 'var(--gradient-1)',
    delay = 0,
    label,
    showPercentage = true,
}: ProgressBarProps) {
    const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0;

    return (
        <div className="w-full">
            {label && (
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-white/80">{label}</span>
                    {showPercentage && (
                        <span className="text-sm font-semibold text-white/90">
                            {Math.round(percentage)}%
                        </span>
                    )}
                </div>
            )}
            <div className="progress-bar">
                <motion.div
                    className="progress-bar-fill"
                    style={{ background: color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{
                        duration: 1.2,
                        delay,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                />
            </div>
        </div>
    );
}
