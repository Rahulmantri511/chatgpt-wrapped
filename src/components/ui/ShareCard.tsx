'use client';

import { forwardRef } from 'react';
import { AnalyticsResult } from '@/lib/analytics';
import { FaRobot } from 'react-icons/fa';

interface ShareCardProps {
    analytics: AnalyticsResult;
    year: number;
}

const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(({ analytics, year }, ref) => {
    const topTopic = analytics.topics[0]?.topic || 'Everything';

    // Explicit colors to avoid Tailwind v4 oklab issues in html2canvas
    const colors = {
        bg: '#030303',
        white: '#ffffff',
        white90: 'rgba(255, 255, 255, 0.9)',
        white60: 'rgba(255, 255, 255, 0.6)',
        white50: 'rgba(255, 255, 255, 0.5)',
        white30: 'rgba(255, 255, 255, 0.3)',
        white20: 'rgba(255, 255, 255, 0.2)',
        white10: 'rgba(255, 255, 255, 0.1)',
        white05: 'rgba(255, 255, 255, 0.05)',
        indigoGlow: 'rgba(99, 102, 241, 0.1)',
        purpleGlow: 'rgba(168, 85, 247, 0.1)',
        gradientStart: 'rgba(49, 46, 129, 0.4)', // indigo-900/40
        gradientEnd: 'rgba(88, 28, 135, 0.4)',   // purple-900/40
    };

    return (
        <div
            ref={ref}
            className="w-[1080px] h-[1920px] p-20 flex flex-col justify-between relative overflow-hidden"
            style={{
                fontFamily: 'Inter, sans-serif',
                backgroundColor: colors.bg,
                color: colors.white
            }}
        >
            {/* Background Elements */}
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'1\'/%3E%3C/svg%3E")' }} />
            <div
                className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2"
                style={{ backgroundColor: colors.indigoGlow }}
            />
            <div
                className="absolute bottom-0 left-0 w-[800px] h-[800px] rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2"
                style={{ backgroundColor: colors.purpleGlow }}
            />

            {/* Header */}
            <div className="relative z-10">
                <div className="flex items-center gap-6 mb-12">
                    <div
                        className="w-24 h-24 rounded-3xl flex items-center justify-center backdrop-blur-xl"
                        style={{ backgroundColor: colors.white05, borderColor: colors.white10, borderWidth: '1px', borderStyle: 'solid' }}
                    >
                        <FaRobot style={{ fontSize: '3rem', color: colors.white90 }} />
                    </div>
                    <div>
                        <h1 className="text-6xl font-bold tracking-tight" style={{ color: colors.white }}>ChatGPT</h1>
                        <p className="text-4xl font-light" style={{ color: colors.white50 }}>Wrapped {year}</p>
                    </div>
                </div>

                <div className="w-full h-[1px]" style={{ backgroundColor: colors.white20 }} />
            </div>

            {/* Core Stats Bento */}
            <div className="grid grid-cols-2 gap-8 relative z-10 flex-1 my-20">
                <div
                    className="rounded-[40px] p-12 flex flex-col justify-center"
                    style={{ backgroundColor: colors.white05, borderColor: colors.white10, borderWidth: '1px', borderStyle: 'solid' }}
                >
                    <p className="text-2xl uppercase tracking-widest mb-4" style={{ color: colors.white50 }}>Conversations</p>
                    <p className="text-8xl font-light" style={{ color: colors.white }}>{analytics.basics.totalConversations}</p>
                </div>

                <div
                    className="rounded-[40px] p-12 flex flex-col justify-center"
                    style={{ backgroundColor: colors.white05, borderColor: colors.white10, borderWidth: '1px', borderStyle: 'solid' }}
                >
                    <p className="text-2xl uppercase tracking-widest mb-4" style={{ color: colors.white50 }}>Words Generated</p>
                    <p className="text-8xl font-light" style={{ color: colors.white }}>{(analytics.basics.totalWords / 1000).toFixed(1)}k</p>
                </div>

                <div
                    className="col-span-2 rounded-[40px] p-16"
                    style={{
                        background: `linear-gradient(135deg, ${colors.gradientStart}, ${colors.gradientEnd})`,
                        borderColor: colors.white10,
                        borderWidth: '1px',
                        borderStyle: 'solid'
                    }}
                >
                    <p className="text-3xl uppercase tracking-widest mb-6" style={{ color: colors.white60 }}>Top Focus</p>
                    <p className="text-[120px] leading-none font-bold tracking-tight" style={{ color: colors.white }}>{topTopic}</p>
                </div>

                <div
                    className="rounded-[40px] p-12 flex flex-col justify-center"
                    style={{ backgroundColor: colors.white05, borderColor: colors.white10, borderWidth: '1px', borderStyle: 'solid' }}
                >
                    <p className="text-2xl uppercase tracking-widest mb-4" style={{ color: colors.white50 }}>Active Days</p>
                    <p className="text-8xl font-light" style={{ color: colors.white }}>{analytics.basics.daysActive}</p>
                </div>

                <div
                    className="rounded-[40px] p-12 flex flex-col justify-center"
                    style={{ backgroundColor: colors.white05, borderColor: colors.white10, borderWidth: '1px', borderStyle: 'solid' }}
                >
                    <p className="text-2xl uppercase tracking-widest mb-4" style={{ color: colors.white50 }}>Longest Streak</p>
                    <p className="text-8xl font-light" style={{ color: colors.white }}>{analytics.streaks.longestStreak}</p>
                </div>
            </div>

            {/* Footer */}
            <div className="relative z-10">
                <p className="text-center text-3xl font-mono uppercase tracking-[0.5em]" style={{ color: colors.white30 }}>Private • Locally Generated</p>
            </div>
        </div>
    );
});

ShareCard.displayName = 'ShareCard';

export default ShareCard;
