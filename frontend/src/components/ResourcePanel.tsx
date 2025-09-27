import React, { useState } from 'react';
import { X, Play, Book, ExternalLink, Clock, Star } from 'lucide-react';
import YouTube from 'react-youtube';
import type { Resource } from '../types/index.ts';

interface ResourcePanelProps {
  resources: Resource[];
  isOpen: boolean;
  onClose: () => void;
}

const ResourcePanel: React.FC<ResourcePanelProps> = ({ resources, isOpen, onClose }) => {
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);

  if (!isOpen) return null;

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play size={16} />;
      case 'course':
        return <Book size={16} />;
      case 'article':
        return <Book size={16} />;
      case 'documentation':
        return <ExternalLink size={16} />;
      default:
        return <Book size={16} />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video':
        return 'bg-red-100 text-red-800';
      case 'course':
        return 'bg-blue-100 text-blue-800';
      case 'article':
        return 'bg-green-100 text-green-800';
      case 'documentation':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const extractVideoId = (url: string) => {
    // For this demo, we'll assume the URL is already a video ID
    return url;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[80vh] flex overflow-hidden">
        {/* Sidebar with resource list */}
        <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Learning Resources</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="p-4 space-y-3">
            {resources.map((resource) => (
              <div
                key={resource.id}
                onClick={() => setSelectedResource(resource)}
                className={`p-4 rounded-lg border cursor-pointer transition-colors hover:bg-gray-50 ${
                  selectedResource?.id === resource.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className={`p-1 rounded ${getResourceIcon(resource.type)}`}>
                      {getResourceIcon(resource.type)}
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(resource.type)}`}>
                      {resource.type}
                    </span>
                  </div>
                </div>

                <h3 className="font-medium text-gray-900 mb-1">{resource.title}</h3>
                
                {resource.description && (
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">{resource.description}</p>
                )}

                <div className="flex items-center justify-between text-xs text-gray-500">
                  {resource.duration && (
                    <div className="flex items-center space-x-1">
                      <Clock size={12} />
                      <span>{resource.duration}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-1">
                    <Star size={12} className="text-yellow-500" />
                    <span>4.8</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main content area */}
        <div className="flex-1 overflow-y-auto">
          {selectedResource ? (
            <div className="p-6">
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    {getResourceIcon(selectedResource.type)}
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">{selectedResource.title}</h1>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ${getTypeColor(selectedResource.type)}`}>
                        {selectedResource.type}
                      </span>
                      {selectedResource.duration && (
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <Clock size={14} />
                          <span>{selectedResource.duration}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {selectedResource.description && (
                  <p className="text-gray-600 mb-6">{selectedResource.description}</p>
                )}
              </div>

              {/* Content based on resource type */}
              {selectedResource.type === 'video' && (
                <div className="mb-6">
                  <YouTube
                    videoId={extractVideoId(selectedResource.url)}
                    opts={{
                      width: '100%',
                      height: '400',
                      playerVars: {
                        autoplay: 0,
                        modestbranding: 1,
                        rel: 0,
                      },
                    }}
                    className="rounded-lg overflow-hidden"
                  />
                </div>
              )}

              {selectedResource.type !== 'video' && (
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <p className="text-gray-600 mb-4">
                    This resource is available externally. Click the button below to access it.
                  </p>
                  <a
                    href={selectedResource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    Open Resource
                  </a>
                </div>
              )}

              {/* Action buttons */}
              <div className="flex space-x-4">
                <button className="flex-1 bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors font-medium">
                  Mark as Complete
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  Save for Later
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              <div className="text-center">
                <Book size={48} className="mx-auto mb-4 opacity-50" />
                <p className="text-lg">Select a resource to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResourcePanel;