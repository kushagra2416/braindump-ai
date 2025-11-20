import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: NextRequest) {
  try {
    const { text, action } = await req.json();

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    let prompt = '';
    
    if (action === 'rewrite') {
      prompt = `Rewrite the following messy thoughts into clear, well-structured, and coherent text. Maintain the original meaning but make it professional and easy to read:\n\n${text}`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const rewrittenText = response.text();
      
      return NextResponse.json({ rewrittenThoughts: rewrittenText });
    }

    // Main analysis prompt
    prompt = `Analyze the following brain dump and provide a comprehensive psychological and organizational analysis. Return ONLY a valid JSON object with this exact structure:

{
  "summary": "A 2-3 sentence overview of the main concerns",
  "themes": [
    {
      "name": "Theme name",
      "description": "Brief description",
      "color": "#667eea"
    }
  ],
  "tasks": [
    {
      "text": "Actionable task",
      "priority": "urgent/important/optional"
    }
  ],
  "emotions": [
    {
      "name": "Emotion name",
      "intensity": 85,
      "color": "#f093fb"
    }
  ],
  "hiddenIntentions": [
    "Deeper motivation or subconscious desire"
  ],
  "insights": "A paragraph of psychological insights about patterns, behaviors, or mindset",
  "motivationalQuote": "An inspiring quote tailored to their situation",
  "advice": "Practical next steps"
}

Brain Dump:
${text}

Provide deep psychological analysis. Identify 3-5 themes, extract 5-10 actionable tasks, detect 3-5 emotions with intensity (0-100), find 2-4 hidden intentions, and give meaningful insights.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let analysisText = response.text();
    
    // Clean up the response - remove markdown code blocks if present
    analysisText = analysisText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const analysis = JSON.parse(analysisText);
    
    // Add IDs and structure the data properly
    const structuredAnalysis = {
      summary: analysis.summary,
      themes: analysis.themes.map((theme: any, idx: number) => ({
        id: `theme-${idx}`,
        name: theme.name,
        description: theme.description,
        color: theme.color || getRandomColor(),
        relatedTasks: []
      })),
      tasks: analysis.tasks.map((task: any, idx: number) => ({
        id: `task-${idx}`,
        text: task.text,
        priority: task.priority || 'optional',
        completed: false
      })),
      priorities: {
        urgent: analysis.tasks.filter((t: any) => t.priority === 'urgent').map((task: any, idx: number) => ({
          id: `urgent-${idx}`,
          text: task.text,
          priority: 'urgent' as const,
          completed: false
        })),
        important: analysis.tasks.filter((t: any) => t.priority === 'important').map((task: any, idx: number) => ({
          id: `important-${idx}`,
          text: task.text,
          priority: 'important' as const,
          completed: false
        })),
        optional: analysis.tasks.filter((t: any) => t.priority === 'optional').map((task: any, idx: number) => ({
          id: `optional-${idx}`,
          text: task.text,
          priority: 'optional' as const,
          completed: false
        }))
      },
      emotions: analysis.emotions.map((emotion: any) => ({
        name: emotion.name,
        intensity: emotion.intensity,
        color: emotion.color || getRandomColor()
      })),
      hiddenIntentions: analysis.hiddenIntentions,
      insights: analysis.insights,
      motivationalQuote: analysis.motivationalQuote
    };

    return NextResponse.json(structuredAnalysis);
  } catch (error: any) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze brain dump', details: error.message },
      { status: 500 }
    );
  }
}

function getRandomColor(): string {
  const colors = [
    '#667eea', '#f093fb', '#4facfe', '#43e97b',
    '#fa709a', '#feca57', '#ff6b6b', '#48dbfb'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}
