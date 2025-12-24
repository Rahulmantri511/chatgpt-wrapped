'use client';

import { motion } from 'framer-motion';
import { FieldCategory } from '@/lib/analytics';

interface FieldsSlideProps {
    fields: FieldCategory[];
}

export default function FieldsSlide({ fields }: FieldsSlideProps) {
    const sortedFields = fields.slice(0, 4);
    const total = sortedFields.reduce((acc, curr) => acc + curr.count, 0);

    return (
        <motion.div
            className="w-full max-w-4xl mx-auto px-6 h-full flex flex-col justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="mb-12">
                <h2 className="text-headline mb-2 text-white">Intellectual Distribution</h2>
                <div className="h-[1px] w-12 bg-white/20" />
            </div>

            <div className="flex flex-col md:flex-row gap-12 items-center">
                {/* Abstract Visualization using Bars instead of Donut for "Tech" feel */}
                <div className="w-full md:w-1/2 space-y-2">
                    {sortedFields.map((field, index) => {
                        const widthPercentage = (field.count / total) * 100;
                        return (
                            <motion.div
                                key={field.name}
                                initial={{ width: 0, opacity: 0 }}
                                animate={{ width: "100%", opacity: 1 }}
                                transition={{ delay: 0.2 + index * 0.1, duration: 1 }}
                                className="group cursor-default"
                            >
                                <div className="flex justify-between text-xs uppercase tracking-wider mb-2 text-secondary">
                                    <span>{field.name}</span>
                                    <span>{Math.round(field.percentage)}%</span>
                                </div>
                                <div className="h-12 w-full bg-white/[0.03] backdrop-blur-sm border border-white/5 relative overflow-hidden group-hover:border-white/20 transition-colors">
                                    <motion.div
                                        className="absolute inset-y-0 left-0 bg-white/10"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${widthPercentage}%` }}
                                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.4 + index * 0.1 }}
                                    />
                                    {/* Subtle noise pattern overlay */}
                                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'1\'/%3E%3C/svg%3E")' }} />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Minimalist Legend / Description */}
                <div className="w-full md:w-1/2 pl-0 md:pl-12 border-l border-white/5">
                    {sortedFields[0] && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1 }}
                        >
                            <p className="text-secondary text-sm uppercase tracking-widest mb-4">Primary Discipline</p>
                            <h3 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
                                You are heavily invested in <span className="text-white border-b border-indigo-500/50 pb-1">{sortedFields[0].name}</span>.
                            </h3>
                            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                                Your prompt history suggests a deep focus on technical execution and implementation details.
                            </p>
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
