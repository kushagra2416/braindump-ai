'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAINSTORMING_PROMPTS, INSPIRATIONAL_TIPS } from './constants';
import { BrainDumpAnalysis, BrainDumpEntry } from './types';
import { saveBrainDump } from './storage';
import LoadingAnimation from './components/LoadingAnimation';
import Dashboard from './components/Dashboard';
import MoodTrendChart from './components/MoodTrendChart';
import MindMap from './components/MindMap';
import History from './components/History';

export default function Home() {
  const [brainDump, setBrainDump] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<BrainDumpAnalysis | null>(null);
  const [currentTip, setCurrentTip] = useState(0);
  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [showRewritten, setShowRewritten] = useState(false);
  const [rewrittenText, setRewrittenText] = useState('');

  useEffect(() => {
    const tipInterval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % INSPIRATIONAL_TIPS.length);
    }, 3000);

    const promptInterval = setInterval(() => {
      setCurrentPrompt((prev) => (prev + 1) % BRAINSTORMING_PROMPTS.length);
    }, 5000);

    return () => {
      clearInterval(tipInterval);
      clearInterval(promptInterval);
    };
  }, []);

  const handleAnalyze = async () => {
    if (!brainDump.trim() || brainDump.trim().split(' ').length < 10) {
      alert('Please write at least 10 words to analyze your thoughts.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/organize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: brainDump }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze');
      }

      const data: BrainDumpAnalysis = await response.json();
      setAnalysis(data);

      // Save to history
      const entry: BrainDumpEntry = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        rawText: brainDump,
        analysis: data,
      };
      saveBrainDump(entry);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to analyze your thoughts. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRewrite = async () => {
    if (!brainDump.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/organize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: brainDump, action: 'rewrite' }),
      });

      if (!response.ok) {
        throw new Error('Failed to rewrite');
      }

      const data = await response.json();
      setRewrittenText(data.rewrittenThoughts);
      setShowRewritten(true);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to rewrite your thoughts. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setAnalysis(null);
    setShowRewritten(false);
    setRewrittenText('');
  };

  const handleSelectHistory = (entry: BrainDumpEntry) => {
    setBrainDump(entry.rawText);
    setAnalysis(entry.analysis);
  };

  if (loading) {
    return <LoadingAnimation />;
  }

  if (analysis) {
    return (
      <>
        <Dashboard analysis={analysis} onBack={handleBack} onRewrite={handleRewrite} />
        <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
          <MindMap analysis={analysis} />
          <MoodTrendChart />
        </div>
        <History onSelect={handleSelectHistory} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="max-w-5xl w-full relative z-10">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4 gradient-text" style={{ fontFamily: 'Poppins, sans-serif' }}>
            BrainDump
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
            AI Mind Organizer
          </p>
          <motion.p
            key={currentTip}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="text-purple-300 text-lg"
          >
            {INSPIRATIONAL_TIPS[currentTip]}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-3xl p-6 md:p-10 neon-glow mb-6"
        >
          <div className="relative">
            <textarea
              value={brainDump}
              onChange={(e) => setBrainDump(e.target.value)}
              placeholder="Dump all your messy thoughts here... (10-30 sentences or more)"
              className="w-full h-64 md:h-80 p-6 bg-white/5 border-2 border-purple-500/30 rounded-2xl text-white placeholder-gray-500 resize-none focus:outline-none focus:border-purple-500/60 transition-all text-lg"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
            <div className="absolute bottom-4 right-4 text-sm text-gray-500">
              {brainDump.trim().split(/\s+/).filter(w => w).length} words
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mt-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAnalyze}
              className="flex-1 py-4 px-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-purple-500/50"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              🧠 Organize My Mind
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRewrite}
              disabled={!brainDump.trim()}
              className="flex-1 py-4 px-8 glass rounded-full font-semibold text-lg hover:neon-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              ✨ Rewrite Clearly
            </motion.button>
          </div>
        </motion.div>

        {/* Brainstorming Prompts */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold mb-4 text-purple-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
            💭 Need inspiration? Try these prompts:
          </h3>
          <AnimatePresence mode="wait">
            <motion.p
              key={currentPrompt}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-gray-300 text-base cursor-pointer hover:text-purple-300 transition-colors"
              onClick={() => setBrainDump(BRAINSTORMING_PROMPTS[currentPrompt] + '\n\n')}
            >
              &quot;{BRAINSTORMING_PROMPTS[currentPrompt]}&quot;
            </motion.p>
          </AnimatePresence>
          <div className="flex gap-2 mt-4 flex-wrap">
            {BRAINSTORMING_PROMPTS.slice(0, 6).map((prompt, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.05 }}
                onClick={() => setBrainDump(prompt + '\n\n')}
                className="px-4 py-2 text-sm glass rounded-full hover:border-purple-500/50 border border-white/10 transition-all"
              >
                {prompt.split(' ').slice(0, 3).join(' ')}...
              </motion.button>
            ))}
          </div>
        </motion.div>

        <History onSelect={handleSelectHistory} />
      </div>

      {/* Rewritten Text Modal */}
      <AnimatePresence>
        {showRewritten && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowRewritten(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-3xl p-8 max-w-3xl w-full max-h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-bold gradient-text" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  ✨ Your Thoughts, Rewritten
                </h2>
                <button
                  onClick={() => setShowRewritten(false)}
                  className="text-gray-400 hover:text-white text-2xl transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-200 text-lg leading-relaxed whitespace-pre-wrap">
                  {rewrittenText}
                </p>
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(rewrittenText);
                    alert('Copied to clipboard!');
                  }}
                  className="flex-1 py-3 px-6 bg-purple-600 rounded-full font-semibold hover:bg-purple-700 transition-all"
                >
                  📋 Copy
                </button>
                <button
                  onClick={() => setShowRewritten(false)}
                  className="flex-1 py-3 px-6 glass rounded-full font-semibold hover:neon-glow transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
