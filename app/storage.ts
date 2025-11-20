import { BrainDumpEntry, MoodTrend } from './types';

const STORAGE_KEY = 'braindump_history';
const MOOD_TRENDS_KEY = 'braindump_mood_trends';

export const saveBrainDump = (entry: BrainDumpEntry): void => {
  if (typeof window === 'undefined') return;
  
  try {
    const existing = getBrainDumpHistory();
    const updated = [entry, ...existing].slice(0, 50); // Keep last 50 entries
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    
    // Update mood trends
    updateMoodTrends(entry);
  } catch (error) {
    console.error('Failed to save brain dump:', error);
  }
};

export const getBrainDumpHistory = (): BrainDumpEntry[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get brain dump history:', error);
    return [];
  }
};

export const deleteBrainDump = (id: string): void => {
  if (typeof window === 'undefined') return;
  
  try {
    const existing = getBrainDumpHistory();
    const updated = existing.filter(entry => entry.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to delete brain dump:', error);
  }
};

const updateMoodTrends = (entry: BrainDumpEntry): void => {
  try {
    const trends = getMoodTrends();
    const today = new Date().toLocaleDateString();
    
    // Calculate mood score based on emotions
    const moodScore = entry.analysis.emotions.reduce((acc, emotion) => {
      const positiveEmotions = ['joy', 'excitement', 'gratitude', 'hope', 'confidence'];
      const isPositive = positiveEmotions.some(pos => emotion.name.toLowerCase().includes(pos));
      return acc + (isPositive ? emotion.intensity : -emotion.intensity);
    }, 0) / entry.analysis.emotions.length;
    
    const dominantEmotion = entry.analysis.emotions.sort((a, b) => b.intensity - a.intensity)[0]?.name || 'neutral';
    
    const existingIndex = trends.findIndex(t => t.date === today);
    const newTrend: MoodTrend = {
      date: today,
      mood: Math.max(-100, Math.min(100, moodScore)),
      dominantEmotion
    };
    
    if (existingIndex >= 0) {
      trends[existingIndex] = newTrend;
    } else {
      trends.push(newTrend);
    }
    
    // Keep last 30 days
    const sorted = trends.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 30);
    localStorage.setItem(MOOD_TRENDS_KEY, JSON.stringify(sorted));
  } catch (error) {
    console.error('Failed to update mood trends:', error);
  }
};

export const getMoodTrends = (): MoodTrend[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(MOOD_TRENDS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get mood trends:', error);
    return [];
  }
};
