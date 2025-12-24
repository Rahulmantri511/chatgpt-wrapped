'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHome, FaChevronLeft, FaChevronRight, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import { AnalyticsResult } from '@/lib/analytics';
import { useSoundEffects } from '@/hooks/useSoundEffects';

import IntroSlide from '@/components/slides/IntroSlide';
import TotalStatsSlide from '@/components/slides/TotalStatsSlide';
import TopTopicsSlide from '@/components/slides/TopTopicsSlide';
import FieldsSlide from '@/components/slides/FieldsSlide';
import TimeAnalyticsSlide from '@/components/slides/TimeAnalyticsSlide';
import WordCloudSlide from '@/components/slides/WordCloudSlide';
import LongestConvosSlide from '@/components/slides/LongestConvosSlide';
import FunFactsSlide from '@/components/slides/FunFactsSlide';
import SummarySlide from '@/components/slides/SummarySlide';

export default function WrappedPage() {
    const router = useRouter();
    const [analytics, setAnalytics] = useState<AnalyticsResult | null>(null);
    const [year, setYear] = useState(2024);
    const [currentSlide, setCurrentSlide] = useState(0);
    const totalSlides = 9;

    const { playTransition, playClick, playHover, toggleMute, isMuted } = useSoundEffects();

    useEffect(() => {
        const data = sessionStorage.getItem('chatgpt-wrapped-data');
        if (data) {
            setAnalytics(JSON.parse(data));
            setYear(parseInt(sessionStorage.getItem('chatgpt-wrapped-year') || '2024'));
        } else {
            router.push('/');
        }
    }, [router]);

    const nextSlide = useCallback(() => {
        if (currentSlide < totalSlides - 1) {
            setCurrentSlide(prev => prev + 1);
            playTransition();
        }
    }, [currentSlide, totalSlides, playTransition]);

    const prevSlide = useCallback(() => {
        if (currentSlide > 0) {
            setCurrentSlide(prev => prev - 1);
            playTransition();
        }
    }, [currentSlide, playTransition]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
            else if (e.key === 'ArrowLeft') prevSlide();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [nextSlide, prevSlide]);

    if (!analytics) return <div className="min-h-screen bg-black" />;

    const renderSlide = () => {
        switch (currentSlide) {
            // Pass onNext to IntroSlide to enable the scroll button
            case 0: return <IntroSlide year={year} onNext={nextSlide} />;
            case 1: return <TotalStatsSlide totalConversations={analytics.basics.totalConversations} totalMessages={analytics.basics.totalMessages} totalWords={analytics.basics.totalWords} daysActive={analytics.basics.daysActive} />;
            case 2: return <TopTopicsSlide topics={analytics.topics} />;
            case 3: return <FieldsSlide fields={analytics.fields} />;
            case 4: return <TimeAnalyticsSlide timeAnalytics={analytics.timeAnalytics} />;
            case 5: return <WordCloudSlide words={analytics.wordCloud} />;
            case 6: return <LongestConvosSlide conversations={analytics.longestConversations} />;
            case 7: return <FunFactsSlide facts={analytics.funFacts} streaks={analytics.streaks} />;
            case 8: return <SummarySlide analytics={analytics} year={year} />;
            default: return <IntroSlide year={year} />;
        }
    };

    return (
        <main className="min-h-screen flex flex-col relative overflow-hidden bg-black text-white selection:bg-white/20">
            {/* Dynamic Ambient Background - Changes based on slide */}
            <div className="fixed inset-0 pointer-events-none transition-colors duration-1000">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px]"
                    style={{
                        background:
                            currentSlide === 0 ? 'rgba(99, 102, 241, 0.05)' : // Indigo for intro
                                currentSlide === 1 ? 'rgba(168, 85, 247, 0.05)' : // Purple for stats
                                    currentSlide === 8 ? 'rgba(236, 72, 153, 0.05)' : // Pink for summary
                                        'rgba(255, 255, 255, 0.02)' // Default
                    }}
                />
            </div>

            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center mix-blend-difference">
                <div className="flex items-center gap-4">
                    <motion.button
                        onClick={() => { playClick(); router.push('/'); }}
                        className="p-2 opacity-50 hover:opacity-100 transition-opacity"
                        whileHover={{ scale: 1.1 }}
                        onMouseEnter={playHover}
                    >
                        <FaHome size={20} />
                    </motion.button>

                    <motion.button
                        onClick={() => { playClick(); toggleMute(); }}
                        className="p-2 opacity-50 hover:opacity-100 transition-opacity"
                        whileHover={{ scale: 1.1 }}
                        onMouseEnter={playHover}
                    >
                        {isMuted ? <FaVolumeMute size={20} /> : <FaVolumeUp size={20} />}
                    </motion.button>
                </div>

                {/* Minimal Progress Indicator */}
                <div className="flex gap-1.5">
                    {Array.from({ length: totalSlides }).map((_, i) => (
                        <motion.div
                            key={i}
                            className="h-1 rounded-full bg-white"
                            initial={{ width: 4, opacity: 0.2 }}
                            animate={{
                                width: i === currentSlide ? 32 : 4,
                                opacity: i === currentSlide ? 1 : 0.2
                            }}
                            transition={{ duration: 0.3 }}
                        />
                    ))}
                </div>
            </header>

            {/* Slide Container */}
            <div className="flex-1 flex items-center justify-center relative z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0, filter: 'blur(20px)', scale: 0.95 }}
                        animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                        exit={{ opacity: 0, filter: 'blur(20px)', scale: 1.05 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full flex flex-col justify-center"
                    >
                        {renderSlide()}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation Controls (Desktop) */}
            <motion.div
                className="fixed bottom-8 right-8 flex gap-4 z-50 mix-blend-difference"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
            >
                <button
                    onClick={() => { playClick(); prevSlide(); }}
                    onMouseEnter={playHover}
                    disabled={currentSlide === 0}
                    className="p-4 border border-white/20 rounded-full hover:bg-white/10 disabled:opacity-20 transition-all hover:scale-110 active:scale-95 group"
                >
                    <FaChevronLeft className="group-hover:-translate-x-0.5 transition-transform" />
                </button>
                <button
                    onClick={() => { playClick(); nextSlide(); }}
                    onMouseEnter={playHover}
                    disabled={currentSlide === totalSlides - 1}
                    className="p-4 border border-white/20 rounded-full hover:bg-white/10 disabled:opacity-20 transition-all hover:scale-110 active:scale-95 group"
                >
                    <FaChevronRight className="group-hover:translate-x-0.5 transition-transform" />
                </button>
            </motion.div>
        </main>
    );
}
