'use client';

import { motion } from 'framer-motion';
import { ConversationHighlight } from '@/lib/analytics';
import { format } from 'date-fns';

interface LongestConvosSlideProps {
    conversations: ConversationHighlight[];
}

export default function LongestConvosSlide({ conversations }: LongestConvosSlideProps) {
    const topConvos = conversations.slice(0, 3);

    return (
        <motion.div
            className="w-full max-w-4xl mx-auto px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="mb-12">
                <h2 className="text-headline text-white mb-4">Deep Dives</h2>
                <p className="text-secondary max-w-md">Sessions where the conversation went further than usual.</p>
            </div>

            <div className="space-y-4">
                {topConvos.map((convo, index) => (
                    <motion.div
                        key={convo.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + index * 0.15, duration: 0.8 }}
                        className="group relative border-b border-white/10 pb-6 last:border-0"
                    >
                        <div className="flex items-start md:items-center justify-between gap-4">
                            <div className="flex-1">
                                <div className="text-xs text-secondary/50 font-mono mb-1 uppercase tracking-widest">
                                    {format(convo.date, 'MMMM d, yyyy')}
                                </div>
                                <h3 className="text-xl md:text-2xl text-white font-light group-hover:text-indigo-400 transition-colors duration-300">
                                    {convo.title}
                                </h3>
                            </div>

                            <div className="flex flex-col items-end gap-1">
                                <div className="text-3xl font-light text-white/90">
                                    {convo.messageCount}
                                </div>
                                <div className="text-xs text-secondary/50 uppercase tracking-widest">
                                    Messages
                                </div>
                            </div>
                        </div>

                        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10 overflow-hidden">
                            <div className="h-full w-0 group-hover:w-full bg-white/40 transition-all duration-700 ease-in-out" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
