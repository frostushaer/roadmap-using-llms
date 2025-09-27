import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { PlayCircle, BookOpen, Code, Target, CheckCircle2, Clock } from 'lucide-react';

interface CustomNodeProps {
  data: {
    label: string;
    description?: string;
    duration?: string;
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    resources?: any[];
    completed?: boolean;
  };
  type: string;
}

const CustomNode: React.FC<CustomNodeProps> = ({ data, type }) => {
  const getNodeIcon = () => {
    switch (type) {
      case 'start':
        return <Target size={20} />;
      case 'skill':
        return <BookOpen size={20} />;
      case 'project':
        return <Code size={20} />;
      case 'goal':
        return <Target size={20} />;
      default:
        return <BookOpen size={20} />;
    }
  };

  const getNodeColor = () => {
    switch (data.difficulty) {
      case 'beginner':
        return 'border-green-500 bg-green-50';
      case 'intermediate':
        return 'border-yellow-500 bg-yellow-50';
      case 'advanced':
        return 'border-red-500 bg-red-50';
      default:
        return 'border-blue-500 bg-blue-50';
    }
  };

  const getDifficultyColor = () => {
    switch (data.difficulty) {
      case 'beginner':
        return 'text-green-600';
      case 'intermediate':
        return 'text-yellow-600';
      case 'advanced':
        return 'text-red-600';
      default:
        return 'text-blue-600';
    }
  };

  return (
    <div className={`p-4 rounded-lg shadow-lg border-2 ${getNodeColor()} min-w-[200px] max-w-[280px] hover:shadow-xl transition-shadow cursor-pointer`}>
      <Handle type="target" position={Position.Top} />
      
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2">
          <div className={`p-1 rounded ${getDifficultyColor()}`}>
            {getNodeIcon()}
          </div>
          {data.completed && (
            <CheckCircle2 size={16} className="text-green-600" />
          )}
        </div>
        {data.resources && data.resources.length > 0 && (
          <PlayCircle size={16} className="text-gray-400" />
        )}
      </div>

      <h3 className="font-semibold text-gray-900 mb-1">{data.label}</h3>
      
      {data.description && (
        <p className="text-sm text-gray-600 mb-2">{data.description}</p>
      )}

      <div className="flex items-center justify-between text-xs text-gray-500">
        {data.duration && (
          <div className="flex items-center space-x-1">
            <Clock size={12} />
            <span>{data.duration}</span>
          </div>
        )}
        {data.difficulty && (
          <span className={`px-2 py-1 rounded-full bg-white ${getDifficultyColor()} font-medium`}>
            {data.difficulty}
          </span>
        )}
      </div>

      {data.resources && data.resources.length > 0 && (
        <div className="mt-2 text-xs text-blue-600 font-medium">
          {data.resources.length} resource{data.resources.length > 1 ? 's' : ''} available
        </div>
      )}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default CustomNode;