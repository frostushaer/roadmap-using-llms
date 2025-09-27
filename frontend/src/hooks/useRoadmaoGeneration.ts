import { useState } from 'react';
import type { UserProfile } from '../types/index.ts';
import type { RoadmapNode, RoadmapEdge } from '../types/index.ts';

export const useRoadmapGeneration = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateRoadmap = async (profile: UserProfile): Promise<{ nodes: RoadmapNode[], edges: RoadmapEdge[] }> => {
    setIsLoading(true);
    setError(null);
    console.log('Generating roadmap with profile:', profile);
    
    try {
      // Call local backend proxy instead of Hugging Face API directly
      const response = await fetch('http://localhost:3001/api/roadmap', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ profile })
      });
      if (!response.ok) {
        throw new Error('Failed to fetch roadmap from backend proxy');
      }
      const data = await response.json();
      // Expecting { nodes: RoadmapNode[], edges: RoadmapEdge[] }
      return { nodes: data.nodes, edges: data.edges };
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate roadmap');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { generateRoadmap, isLoading, error };
};