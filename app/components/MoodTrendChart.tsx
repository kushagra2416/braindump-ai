'use client';

import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { getMoodTrends } from '../storage';
import { MoodTrend } from '../types';
import { motion } from 'framer-motion';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function MoodTrendChart() {
  const [trends, setTrends] = useState<MoodTrend[]>([]);

  useEffect(() => {
    setTrends(getMoodTrends());
  }, []);

  if (trends.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass rounded-3xl p-6 md:p-8"
      >
        <h2 className="text-2xl font-semibold mb-4 text-purple-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
          📊 Mood Trends
        </h2>
        <p className="text-gray-400 text-center py-8">
          Start dumping your thoughts to track your mood over time!
        </p>
      </motion.div>
    );
  }

  const chartData = {
    labels: trends.reverse().map(t => new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
    datasets: [
      {
        label: 'Mood Score',
        data: trends.map(t => t.mood),
        borderColor: 'rgba(138, 116, 249, 1)',
        backgroundColor: 'rgba(138, 116, 249, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBackgroundColor: 'rgba(138, 116, 249, 1)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(26, 26, 46, 0.9)',
        titleColor: '#fff',
        bodyColor: '#ddd',
        borderColor: 'rgba(138, 116, 249, 0.5)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: function(context: any) {
            const trend = trends[context.dataIndex];
            return [
              `Mood: ${context.parsed.y > 0 ? '+' : ''}${context.parsed.y.toFixed(0)}`,
              `Emotion: ${trend.dominantEmotion}`
            ];
          }
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: '#9ca3af',
        },
      },
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: '#9ca3af',
        },
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6 md:p-8"
    >
      <h2 className="text-2xl font-semibold mb-6 text-purple-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
        📊 Mood Trends Over Time
      </h2>
      <div className="h-64 md:h-80">
        <Line data={chartData} options={options} />
      </div>
    </motion.div>
  );
}
