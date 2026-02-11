'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import SightsList from '@/components/SightsList';
import { sights } from '@/data/sights';

// Dynamically import Map to avoid SSR issues with Leaflet
const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg">
      <p className="text-gray-500">Loading map...</p>
    </div>
  ),
});

const STORAGE_KEY = 'thailand-sights-visited';

export default function Home() {
  const [visitedSights, setVisitedSights] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  // Load visited sights from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setVisitedSights(new Set(parsed));
      } catch (error) {
        console.error('Error loading visited sights:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever visitedSights changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(visitedSights)));
    }
  }, [visitedSights, isLoaded]);

  const toggleVisited = (sightId: string) => {
    setVisitedSights(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sightId)) {
        newSet.delete(sightId);
      } else {
        newSet.add(sightId);
      }
      return newSet;
    });
  };

  const handleSightClick = (sightId: string) => {
    toggleVisited(sightId);
  };

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-2rem)]">
          {/* Left Panel - Sights List */}
          <div className="bg-white rounded-lg shadow-lg p-6 overflow-hidden flex flex-col">
            <SightsList
              sights={sights}
              visitedSights={visitedSights}
              onToggleVisited={toggleVisited}
            />
          </div>

          {/* Right Panel - Map */}
          <div className="bg-white rounded-lg shadow-lg p-6 overflow-hidden">
            <div className="h-full">
              <Map
                sights={sights}
                visitedSights={visitedSights}
                onSightClick={handleSightClick}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
