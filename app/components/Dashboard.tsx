'use client';

import { motion } from 'framer-motion';
import { BrainDumpAnalysis } from '../types';

interface DashboardProps {
  analysis: BrainDumpAnalysis;
  onBack: () => void;
  onRewrite: () => void;
}

export default function Dashboard({ analysis, onBack, onRewrite }: DashboardProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen p-4 md:p-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8 flex justify-between items-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold gradient-text" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Your Mind, Organized
          </h1>
          <div className="flex gap-3">
            <button
              onClick={onRewrite}
              className="glass px-6 py-3 rounded-full text-white hover:neon-glow transition-all duration-300"
            >
              ✨ Rewrite Clearly
            </button>
            <button
              onClick={onBack}
              className="glass px-6 py-3 rounded-full text-white hover:neon-glow transition-all duration-300"
            >
              ← New Dump
            </button>
          </div>
        </motion.div>

        {/* Summary Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-3xl p-6 md:p-8 mb-6 neon-glow"
        >
          <h2 className="text-2xl font-semibold mb-4 text-purple-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
            📝 Summary
          </h2>
          <p className="text-lg text-gray-200 leading-relaxed">{analysis.summary}</p>
        </motion.div>

        {/* Motivational Quote */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-3xl p-6 md:p-8 mb-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10"
        >
          <p className="text-xl md:text-2xl font-medium text-center italic text-purple-200">
            &quot;{analysis.motivationalQuote}&quot;
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Theme Clusters */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-3xl p-6"
          >
            <h2 className="text-2xl font-semibold mb-4 text-purple-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
              🎨 Themes
            </h2>
            <div className="space-y-3">
              {analysis.themes.map((theme, idx) => (
                <motion.div
                  key={theme.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="p-4 rounded-xl"
                  style={{
                    background: `linear-gradient(135deg, ${theme.color}20, ${theme.color}10)`,
                    borderLeft: `4px solid ${theme.color}`
                  }}
                >
                  <h3 className="font-semibold text-lg mb-1" style={{ color: theme.color }}>
                    {theme.name}
                  </h3>
                  <p className="text-gray-300 text-sm">{theme.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Emotions */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-3xl p-6"
          >
            <h2 className="text-2xl font-semibold mb-4 text-purple-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
              💭 Emotional State
            </h2>
            <div className="space-y-4">
              {analysis.emotions.map((emotion, idx) => (
                <motion.div
                  key={idx}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-medium" style={{ color: emotion.color }}>
                      {emotion.name}
                    </span>
                    <span className="text-gray-400">{emotion.intensity}%</span>
                  </div>
                  <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${emotion.intensity}%` }}
                      transition={{ delay: 0.5 + idx * 0.1, duration: 0.8 }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${emotion.color}, ${emotion.color}cc)`
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Priority Sections */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-3xl p-6 md:p-8 mb-6"
        >
          <h2 className="text-2xl font-semibold mb-6 text-purple-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
            ✅ Action Items
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Urgent */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-red-400 flex items-center gap-2">
                <span className="text-2xl">🔥</span> Urgent
              </h3>
              <div className="space-y-2">
                {analysis.priorities.urgent.map((task, idx) => (
                  <motion.div
                    key={task.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6 + idx * 0.05 }}
                    className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-sm"
                  >
                    {task.text}
                  </motion.div>
                ))}
                {analysis.priorities.urgent.length === 0 && (
                  <p className="text-gray-500 text-sm italic">No urgent tasks</p>
                )}
              </div>
            </div>

            {/* Important */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-yellow-400 flex items-center gap-2">
                <span className="text-2xl">⭐</span> Important
              </h3>
              <div className="space-y-2">
                {analysis.priorities.important.map((task, idx) => (
                  <motion.div
                    key={task.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6 + idx * 0.05 }}
                    className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-sm"
                  >
                    {task.text}
                  </motion.div>
                ))}
                {analysis.priorities.important.length === 0 && (
                  <p className="text-gray-500 text-sm italic">No important tasks</p>
                )}
              </div>
            </div>

            {/* Optional */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-400 flex items-center gap-2">
                <span className="text-2xl">💡</span> Optional
              </h3>
              <div className="space-y-2">
                {analysis.priorities.optional.map((task, idx) => (
                  <motion.div
                    key={task.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6 + idx * 0.05 }}
                    className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 text-sm"
                  >
                    {task.text}
                  </motion.div>
                ))}
                {analysis.priorities.optional.length === 0 && (
                  <p className="text-gray-500 text-sm italic">No optional tasks</p>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Hidden Intentions */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="glass rounded-3xl p-6 md:p-8 mb-6"
        >
          <h2 className="text-2xl font-semibold mb-4 text-purple-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
            🔍 Hidden Intentions
          </h2>
          <div className="space-y-3">
            {analysis.hiddenIntentions.map((intention, idx) => (
              <motion.div
                key={idx}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 + idx * 0.1 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-purple-500/10"
              >
                <span className="text-2xl">🎯</span>
                <p className="text-gray-200 flex-1">{intention}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Insights */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="glass rounded-3xl p-6 md:p-8"
        >
          <h2 className="text-2xl font-semibold mb-4 text-purple-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
            💡 Deep Insights
          </h2>
          <p className="text-lg text-gray-200 leading-relaxed">{analysis.insights}</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
