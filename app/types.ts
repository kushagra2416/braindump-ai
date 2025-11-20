export interface BrainDumpAnalysis {
  summary: string;
  themes: Theme[];
  tasks: Task[];
  priorities: {
    urgent: Task[];
    important: Task[];
    optional: Task[];
  };
  emotions: Emotion[];
  hiddenIntentions: string[];
  insights: string;
  motivationalQuote: string;
  rewrittenThoughts?: string;
}

export interface Theme {
  id: string;
  name: string;
  description: string;
  color: string;
  relatedTasks: string[];
}

export interface Task {
  id: string;
  text: string;
  priority: 'urgent' | 'important' | 'optional';
  theme?: string;
  completed: boolean;
}

export interface Emotion {
  name: string;
  intensity: number;
  color: string;
}

export interface BrainDumpEntry {
  id: string;
  timestamp: number;
  rawText: string;
  analysis: BrainDumpAnalysis;
  mood?: string;
}

export interface MoodTrend {
  date: string;
  mood: number;
  dominantEmotion: string;
}
