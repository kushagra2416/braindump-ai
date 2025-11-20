'use client';

import { useCallback, useEffect, useState } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { BrainDumpAnalysis } from '../types';
import { motion } from 'framer-motion';

interface MindMapProps {
  analysis: BrainDumpAnalysis;
}

export default function MindMap({ analysis }: MindMapProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!analysis) return;

    const centerX = 400;
    const centerY = 200;
    const radius = 250;

    // Center node
    const centerNode: Node = {
      id: 'center',
      type: 'default',
      position: { x: centerX, y: centerY },
      data: {
        label: '🧠 Your Mind'
      },
      style: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: '2px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '50%',
        width: 120,
        height: 120,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '16px',
        fontWeight: 'bold',
        boxShadow: '0 0 30px rgba(138, 116, 249, 0.5)',
      }
    };

    // Theme nodes (roots)
    const themeNodes: Node[] = analysis.themes.map((theme, idx) => {
      const angle = (2 * Math.PI * idx) / analysis.themes.length;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      return {
        id: theme.id,
        type: 'default',
        position: { x, y },
        data: {
          label: `${theme.name}`
        },
        style: {
          background: `linear-gradient(135deg, ${theme.color}dd, ${theme.color}88)`,
          color: 'white',
          border: `2px solid ${theme.color}`,
          borderRadius: '12px',
          padding: '12px 20px',
          fontSize: '14px',
          fontWeight: '600',
          boxShadow: `0 0 20px ${theme.color}60`,
        }
      };
    });

    // Task nodes (leaves)
    const taskNodes: Node[] = [];
    const taskEdges: Edge[] = [];
    
    analysis.tasks.forEach((task, taskIdx) => {
      const themeIdx = taskIdx % analysis.themes.length;
      const theme = analysis.themes[themeIdx];
      const themeNode = themeNodes[themeIdx];
      
      const angle = (2 * Math.PI * taskIdx) / analysis.tasks.length;
      const taskRadius = radius + 150;
      const x = centerX + taskRadius * Math.cos(angle);
      const y = centerY + taskRadius * Math.sin(angle);

      taskNodes.push({
        id: task.id,
        type: 'default',
        position: { x, y },
        data: {
          label: task.text.length > 30 ? task.text.substring(0, 30) + '...' : task.text
        },
        style: {
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          color: '#e5e7eb',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '8px',
          padding: '8px 12px',
          fontSize: '12px',
          maxWidth: '150px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
        }
      });

      // Edge from theme to task
      taskEdges.push({
        id: `${theme.id}-${task.id}`,
        source: theme.id,
        target: task.id,
        type: 'smoothstep',
        animated: true,
        style: { 
          stroke: theme.color, 
          strokeWidth: 2,
          opacity: 0.6
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: theme.color,
        },
      });
    });

    // Edges from center to themes
    const themeEdges: Edge[] = analysis.themes.map(theme => ({
      id: `center-${theme.id}`,
      source: 'center',
      target: theme.id,
      type: 'smoothstep',
      animated: true,
      style: { 
        stroke: theme.color, 
        strokeWidth: 3,
        opacity: 0.8
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: theme.color,
      },
    }));

    setNodes([centerNode, ...themeNodes, ...taskNodes]);
    setEdges([...themeEdges, ...taskEdges]);
  }, [analysis, setNodes, setEdges]);

  if (!isClient) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6 md:p-8 mb-6"
    >
      <h2 className="text-2xl font-semibold mb-6 text-purple-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
        🗺️ Mind Map Visualization
      </h2>
      <div className="h-[500px] rounded-xl overflow-hidden bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          attributionPosition="bottom-left"
        >
          <Background color="#333" gap={16} />
          <Controls />
        </ReactFlow>
      </div>
    </motion.div>
  );
}
