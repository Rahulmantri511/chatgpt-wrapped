'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { FaRobot, FaGithub, FaArrowRight } from 'react-icons/fa';
import { parseConversations, ChatGPTConversation } from '@/lib/parser';
import { analyzeData, AnalyticsResult } from '@/lib/analytics';

export default function HomePage() {
  const router = useRouter();
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = useCallback(async (file: File) => {
    if (!file.name.endsWith('.json')) {
      setError('Please upload a JSON file');
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const text = await file.text();
      const data: ChatGPTConversation[] = JSON.parse(text);
      if (!Array.isArray(data)) throw new Error('Invalid file format');

      const parsed = parseConversations(data);
      const analytics = analyzeData(parsed);

      sessionStorage.setItem('chatgpt-wrapped-data', JSON.stringify(analytics));
      sessionStorage.setItem('chatgpt-wrapped-year', new Date().getFullYear().toString());

      router.push('/wrapped');
    } catch (err) {
      console.error(err);
      setError('Failed to parse file. Ensure it is a valid ChatGPT export.');
    } finally {
      setIsProcessing(false);
    }
  }, [router]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }, [processFile]);

  // Demo data loading (simplified for brevity, logic same as before)
  const loadDemoData = useCallback(() => {
    const demoData: AnalyticsResult = {
      basics: {
        totalConversations: 847,
        totalMessages: 12543,
        totalWords: 423891,
        avgMessagesPerConvo: 15,
        avgWordsPerMessage: 34,
        daysActive: 245,
      },
      topics: [
        { topic: 'System Architecture', count: 312, percentage: 28, emoji: '' },
        { topic: 'Machine Learning', count: 189, percentage: 17, emoji: '' },
        { topic: 'Creative Writing', count: 156, percentage: 14, emoji: '' },
        { topic: 'Algorithm Design', count: 112, percentage: 10, emoji: '' },
        { topic: 'Business Strategy', count: 89, percentage: 8, emoji: '' },
        { topic: 'UI/UX Design', count: 67, percentage: 6, emoji: '' },
      ],
      fields: [
        { name: 'Engineering', count: 423, percentage: 50, color: '#8B5CF6', emoji: '' },
        { name: 'Product', count: 178, percentage: 21, color: '#EC4899', emoji: '' },
        { name: 'Research', count: 134, percentage: 16, color: '#10B981', emoji: '' },
        { name: 'Strategy', count: 67, percentage: 8, color: '#F59E0B', emoji: '' },
        { name: 'Design', count: 45, percentage: 5, color: '#3B82F6', emoji: '' },
      ],
      timeAnalytics: {
        hourlyActivity: [2, 1, 0, 0, 1, 3, 8, 15, 25, 32, 45, 52, 48, 42, 38, 45, 58, 62, 55, 48, 42, 35, 18, 8],
        dailyActivity: [45, 132, 156, 148, 142, 158, 66],
        monthlyActivity: [62, 58, 72, 85, 92, 78, 65, 54, 68, 82, 75, 56],
        peakHour: 17,
        peakDay: 'Friday',
        peakMonth: 'May',
      },
      longestConversations: [
        { id: '1', title: 'Distributed Systems Scaling Strategy', messageCount: 156, wordCount: 12453, date: new Date('2024-06-15') },
        { id: '2', title: 'Transformer Model Architecture Deep Dive', messageCount: 134, wordCount: 10234, date: new Date('2024-04-22') },
        { id: '3', title: 'Sci-Fi Novel Plot Development', messageCount: 112, wordCount: 8765, date: new Date('2024-08-10') },
      ],
      mostActiveConversations: [], // Populated but unused in demo for now
      wordCloud: [
        { word: 'architecture', count: 892, size: 48 },
        { word: 'optimization', count: 654, size: 42 },
        { word: 'scale', count: 543, size: 38 },
        { word: 'interface', count: 487, size: 35 },
        { word: 'deployment', count: 423, size: 32 },
        { word: 'latency', count: 398, size: 30 },
        { word: 'database', count: 356, size: 28 },
        { word: 'async', count: 312, size: 26 },
      ],
      streaks: { longestStreak: 23, currentStreak: 7 },
      funFacts: [
        'You wrote the equivalent of 8 technical whitepapers.',
        'Total uptime: active 245 days this year.',
        'Friday at 5PM is your peak creative hour.',
      ],
    };

    sessionStorage.setItem('chatgpt-wrapped-data', JSON.stringify(demoData));
    sessionStorage.setItem('chatgpt-wrapped-year', '2024');
    router.push('/wrapped');
  }, [router]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-black selection:bg-white/20">
      <div className="ambient-glow" />
      <div className="ambient-glow-2" />

      <motion.div
        className="max-w-xl w-full text-center z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="mb-8 flex justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
        >
          <div className="w-16 h-16 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center backdrop-blur-md">
            <FaRobot className="text-2xl text-white/80" />
          </div>
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6">
          ChatGPT <span className="text-white/40 font-light italic">Wrapped</span>
        </h1>

        <p className="text-lg text-secondary font-light mb-12 max-w-md mx-auto leading-relaxed">
          A definitive analysis of your intellectual journey with AI. Private, secure, and beautiful.
        </p>

        <div className="space-y-4">
          {/* Upload Zone */}
          <div
            className={`upload-zone p-10 group relative overflow-hidden ${isDragging ? 'dragging' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept=".json"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
              disabled={isProcessing}
            />
            <label htmlFor="file-upload" className="cursor-pointer relative z-10">
              <AnimatePresence mode="wait">
                {isProcessing ? (
                  <motion.div
                    key="processing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center"
                  >
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin mb-3" />
                    <p className="text-sm font-medium text-white tracking-wide">ANALYZING DATA...</p>
                  </motion.div>
                ) : (
                  <motion.div key="upload" className="flex flex-col items-center gap-3">
                    <span className="text-sm font-mono text-secondary uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full bg-white/[0.02]">
                      Upload conversations.json
                    </span>
                    <span className="text-xs text-secondary/50 group-hover:text-secondary transition-colors">
                      Drag & Drop or Click to Browse
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </label>

            {/* Hover Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none transform translate-y-full group-hover:translate-y-[-100%]" />
          </div>

          {/* Demo Button */}
          <motion.button
            onClick={loadDemoData}
            className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl border border-white/5 hover:bg-white/[0.03] transition-all text-secondary hover:text-white text-sm tracking-wide group"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            Load Demo Data <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        {error && (
          <p className="mt-6 text-red-400 text-sm bg-red-500/10 py-2 px-4 rounded border border-red-500/20">
            {error}
          </p>
        )}
      </motion.div>

      <footer className="absolute bottom-6 text-xs text-white/20 font-mono flex gap-6">
        <a href="#" className="hover:text-white/60 transition-colors">PRIVACY POLICY</a>
        <a href="#" className="hover:text-white/60 transition-colors flex items-center gap-2"><FaGithub /> OPEN SOURCE</a>
      </footer>
    </main>
  );
}
