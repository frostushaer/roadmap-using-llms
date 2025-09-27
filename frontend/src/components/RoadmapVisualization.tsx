import React, { useCallback, useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  Controls,
  Background,
  MiniMap,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import type { RoadmapNode, RoadmapEdge, Resource } from '../types';
import CustomNode from './CustomNode';
import ResourcePanel from './ResourcePanel';
import { useCourseGeneration } from '../hooks/useCourseGeneration';

interface RoadmapVisualizationProps {
  initialNodes: RoadmapNode[];
  initialEdges: RoadmapEdge[];
  onGenerateCourse: (modules: any[]) => void;
}

const nodeTypes = {
  start: CustomNode,
  skill: CustomNode,
  project: CustomNode,
  goal: CustomNode,
};

const RoadmapVisualization: React.FC<RoadmapVisualizationProps> = ({
  initialNodes,
  initialEdges,
  onGenerateCourse,
}) => {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedResources, setSelectedResources] = useState<Resource[]>([]);
  const [showResources, setShowResources] = useState(false);
  
  const { generateCourse, isLoading: isCourseLoading } = useCourseGeneration();

  const onConnect = useCallback(
  (params: any) => setEdges((eds) => addEdge(params, eds)),
  [setEdges]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: any) => {
    const roadmapNode = node as RoadmapNode;
    if (roadmapNode.data.resources && roadmapNode.data.resources.length > 0) {
      setSelectedResources(roadmapNode.data.resources);
      setShowResources(true);
    }
  }, []);

  const handleGenerateCourse = async () => {
    try {
      const courseModules = await generateCourse({ nodes: nodes as RoadmapNode[], edges });
      onGenerateCourse(courseModules);
    } catch (error) {
      console.error('Failed to generate course:', error);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Your Learning Roadmap</h1>
            <p className="text-gray-600 mt-1">Click on nodes to explore resources and track progress</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Beginner</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span>Intermediate</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>Advanced</span>
              </div>
            </div>
            <button
              onClick={handleGenerateCourse}
              disabled={isCourseLoading}
              className="flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-lg hover:from-purple-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <BookOpen size={20} className="mr-2" />
              {isCourseLoading ? 'Generating...' : 'Generate Course'}
            </button>
          </div>
        </div>
      </div>

      <div className="h-screen">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          className="bg-gray-50"
        >
          <Controls />
          <Background variant={BackgroundVariant.Lines} gap={12} size={1} />
        </ReactFlow>
      </div>

      {showResources && (
        <ResourcePanel
          resources={selectedResources}
          isOpen={showResources}
          onClose={() => setShowResources(false)}
        />
      )}
    </div>
  );
};

export default RoadmapVisualization;