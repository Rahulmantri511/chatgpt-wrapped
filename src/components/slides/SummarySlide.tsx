'use client';

import { motion } from 'framer-motion';
import { AnalyticsResult } from '@/lib/analytics';
import { FaTwitter, FaMarkdown, FaDownload, FaImage } from 'react-icons/fa';
import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { useSoundEffects } from '@/hooks/useSoundEffects';

import ShareCard from '../ui/ShareCard';

interface SummarySlideProps {
    analytics: AnalyticsResult;
    year: number;
}

export default function SummarySlide({ analytics, year }: SummarySlideProps) {
    const topTopic = analytics.topics[0]?.topic || 'Everything';
    const cardRef = useRef<HTMLDivElement>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const { playSuccess, playClick } = useSoundEffects();

    const handleShareTwitter = () => {
        playClick();
        const text = `My ${year} ChatGPT Wrapped.\n\n${analytics.basics.totalConversations} Sessions\n${(analytics.basics.totalWords / 1000).toFixed(1)}k Words\nTop Focus: ${topTopic}\n\n#ChatGPTWrapped`;
        const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    const handleDownloadImage = async () => {
        if (!cardRef.current || isGenerating) return;

        playClick();
        setIsGenerating(true);
        try {
            const element = cardRef.current;

            // Wait a moment for layout to stabilize if it was just mounted/displayed
            await new Promise(resolve => setTimeout(resolve, 100));

            const canvas = await html2canvas(element, {
                scale: 1, // Native scale since element is already 1080x1920
                backgroundColor: '#030303',
                logging: false,
                useCORS: true,
                // improved text rendering settings
                letterRendering: true,
                allowTaint: true,
            });

            const image = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = image;
            link.download = `chatgpt-wrapped-${year}.png`;
            link.click();

            playSuccess(); // Play success sound after download logic
        } catch (err) {
            console.error('Failed to generate image', err);
            alert('Could not generate image. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <motion.div
            className="w-full max-w-3xl mx-auto px-6 text-center relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            {/* 
        Off-screen rendering for specific capture 
        We use fixed position with high z-index but far off-screen to ensure 
        the browser layout engine fully renders it without it being visible.
        Transform/scale methods often break inner layout calculations in html2canvas.
      */}
            <div
                style={{
                    position: 'fixed',
                    top: '-10000px',
                    left: '-10000px',
                    width: '1080px',
                    height: '1920px',
                    zIndex: -1,
                    overflow: 'hidden' // Ensure no scrollbars
                }}
            >
                <ShareCard ref={cardRef} analytics={analytics} year={year} />
            </div>

            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="glass-card p-12 relative overflow-hidden mb-12"
            >
                {/* Background Texture */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/50 via-transparent to-transparent" />

                <div className="relative z-10">
                    <p className="text-secondary text-sm uppercase tracking-[0.2em] mb-6">Year in Review</p>
                    <h2 className="text-display text-white mb-2">{year}</h2>
                    <div className="w-12 h-[1px] bg-white/30 mx-auto mb-8" />

                    <div className="grid grid-cols-2 gap-y-8 gap-x-4 mb-10">
                        <div>
                            <div className="text-4xl font-light text-white mb-1">{analytics.basics.totalConversations}</div>
                            <div className="text-xs text-secondary uppercase tracking-widest">Sessions</div>
                        </div>
                        <div>
                            <div className="text-4xl font-light text-white mb-1">{analytics.basics.daysActive}</div>
                            <div className="text-xs text-secondary uppercase tracking-widest">Active Days</div>
                        </div>
                        <div className="col-span-2">
                            <div className="text-lg text-white/80 font-light mb-1 border-b border-white/10 pb-4 inline-block px-8">
                                Top Focus: <span className="text-white">{topTopic}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-center gap-4">
                        <motion.button
                            onClick={handleDownloadImage}
                            disabled={isGenerating}
                            className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-medium text-sm rounded-full hover:bg-neutral-200 transition-colors disabled:opacity-50"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {isGenerating ? (
                                <span className="animate-pulse">Generating...</span>
                            ) : (
                                <>
                                    <FaImage /> Save as Image
                                </>
                            )}
                        </motion.button>

                        <motion.button
                            onClick={handleShareTwitter}
                            className="flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-medium text-sm rounded-full hover:bg-white/20 transition-colors"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <FaTwitter /> Share Text
                        </motion.button>
                    </div>
                </div>
            </motion.div>

            <p className="text-secondary/40 text-xs tracking-widest uppercase">
                Generated Locally • Private • Secure
            </p>
        </motion.div>
    );
}
