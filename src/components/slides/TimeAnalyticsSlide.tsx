'use client';

import { motion } from 'framer-motion';
import { TimeAnalytics } from '@/lib/analytics';

interface TimeAnalyticsSlideProps {
    timeAnalytics: TimeAnalytics;
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);

export default function TimeAnalyticsSlide({ timeAnalytics }: TimeAnalyticsSlideProps) {
    const maxHourly = Math.max(...timeAnalytics.hourlyActivity, 1);

    return (
        <motion.div
            className="w-full max-w-5xl mx-auto px-6 h-full flex flex-col justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-6">
                <div>
                    <h2 className="text-headline text-white mb-2">Temporal Patterns</h2>
                    <p className="text-secondary font-light">Analysis of your peak cognitive hours.</p>
                </div>
                <div className="text-right mt-6 md:mt-0">
                    <div className="text-sm text-secondary uppercase tracking-widest mb-1">Peak Productivity</div>
                    <div className="text-3xl font-light text-white">
                        {timeAnalytics.peakHour}:00 <span className="text-white/30">—</span> {timeAnalytics.peakHour + 1}:00
                    </div>
                </div>
            </div>

            {/* Modern Data Viz Chart */}
            <div className="w-full h-64 md:h-80 flex items-end gap-[1px] md:gap-1 mb-8 relative">
                {/* Background Grid Lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                    <div className="w-full h-[1px] bg-white/20 border-t border-dashed border-white/50" />
                    <div className="w-full h-[1px] bg-white/20 border-t border-dashed border-white/50" />
                    <div className="w-full h-[1px] bg-white/20 border-t border-dashed border-white/50" />
                </div>

                {HOURS.map((hour, index) => {
                    const value = timeAnalytics.hourlyActivity[hour];
                    const height = (value / maxHourly) * 100;
                    const isPeak = hour === timeAnalytics.peakHour;

                    return (
                        <motion.div
                            key={hour}
                            className="group relative flex-1"
                            style={{ height: `${Math.max(height, 2)}%` }}
                            initial={{ height: 0 }}
                            animate={{ height: `${Math.max(height, 2)}%` }}
                            transition={{ duration: 1, delay: 0.2 + index * 0.02, ease: "easeOut" }}
                        >
                            <div
                                className={`w-full h-full transition-all duration-500
                  ${isPeak ? 'bg-white shadow-[0_0_20px_rgba(255,255,255,0.3)]' : 'bg-white/20 hover:bg-white/40'}
                `}
                            />

                            {/* Tooltip */}
                            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md border border-white/20 px-3 py-1 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                                {hour}:00 — {value} chats
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Axis Labels */}
            <div className="flex justify-between text-xs text-secondary/50 font-mono border-t border-white/10 pt-2">
                <span>00:00</span>
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>23:59</span>
            </div>
        </motion.div>
    );
}
