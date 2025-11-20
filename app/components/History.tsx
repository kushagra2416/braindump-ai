'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getBrainDumpHistory, deleteBrainDump } from '../storage';
import { BrainDumpEntry } from '../types';

interface HistoryProps {
  onSelect: (entry: BrainDumpEntry) => void;
}

export default function History({ onSelect }: HistoryProps) {
  const [history, setHistory] = useState<BrainDumpEntry[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setHistory(getBrainDumpHistory());
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteBrainDump(id);
    setHistory(getBrainDumpHistory());
  };

  if (history.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="glass px-6 py-3 rounded-full text-white neon-glow flex items-center gap-2"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="text-xl">📚</span>
        <span>History ({history.length})</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-16 right-0 w-96 max-h-[600px] overflow-y-auto glass rounded-2xl p-4 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-4 sticky top-0 bg-[#1a1a2e]/90 backdrop-blur-md p-2 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-300">Your Brain Dumps</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              {history.map((entry, idx) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => {
                    onSelect(entry);
                    setIsOpen(false);
                  }}
                  className="p-4 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-all border border-white/10 hover:border-purple-500/50 group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs text-gray-400">
                      {new Date(entry.timestamp).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                    <button
                      onClick={(e) => handleDelete(entry.id, e)}
                      className="text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-300"
                    >
                      🗑️
                    </button>
                  </div>
                  <p className="text-sm text-gray-300 line-clamp-2 mb-2">
                    {entry.rawText}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {entry.analysis.emotions.slice(0, 3).map((emotion, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 rounded-full"
                        style={{
                          background: `${emotion.color}20`,
                          color: emotion.color,
                          border: `1px solid ${emotion.color}40`
                        }}
                      >
                        {emotion.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
