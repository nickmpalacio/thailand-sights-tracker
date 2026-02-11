'use client';

import { Sight } from '@/data/sights';
import { useState, useMemo } from 'react';

interface SightsListProps {
  sights: Sight[];
  visitedSights: Set<string>;
  onToggleVisited: (sightId: string) => void;
}

export default function SightsList({ sights, visitedSights, onToggleVisited }: SightsListProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Get unique categories and locations
  const categories = useMemo(() => {
    const cats = new Set(sights.map(s => s.category));
    return ['all', ...Array.from(cats).sort()];
  }, [sights]);

  const locations = useMemo(() => {
    const locs = new Set(sights.map(s => s.location));
    return ['all', ...Array.from(locs).sort()];
  }, [sights]);

  // Filter sights
  const filteredSights = useMemo(() => {
    return sights.filter(sight => {
      const matchesCategory = categoryFilter === 'all' || sight.category === categoryFilter;
      const matchesLocation = locationFilter === 'all' || sight.location === locationFilter;
      const matchesSearch = searchQuery === '' ||
        sight.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sight.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesLocation && matchesSearch;
    });
  }, [sights, categoryFilter, locationFilter, searchQuery]);

  // Calculate stats
  const visitedCount = sights.filter(s => visitedSights.has(s.id)).length;
  const totalCount = sights.length;
  const percentage = totalCount > 0 ? Math.round((visitedCount / totalCount) * 100) : 0;

  return (
    <div className="flex flex-col h-full">
      {/* Stats */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-lg mb-4">
        <h2 className="text-2xl font-bold mb-2">Thailand Sights Tracker</h2>
        <div className="flex items-center gap-4">
          <div className="text-4xl font-bold">{visitedCount}/{totalCount}</div>
          <div>
            <div className="text-sm opacity-90">Sights Visited</div>
            <div className="text-lg font-semibold">{percentage}% Complete</div>
          </div>
        </div>
        <div className="w-full bg-white/30 rounded-full h-2 mt-3">
          <div
            className="bg-white rounded-full h-2 transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-3 mb-4">
        <input
          type="text"
          placeholder="Search sights..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <div className="grid grid-cols-2 gap-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {locations.map(loc => (
              <option key={loc} value={loc}>
                {loc === 'all' ? 'All Locations' : loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Sights List */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {filteredSights.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg">No sights found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          filteredSights.map((sight) => {
            const isVisited = visitedSights.has(sight.id);
            return (
              <div
                key={sight.id}
                onClick={() => onToggleVisited(sight.id)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  isVisited
                    ? 'bg-green-50 border-green-500'
                    : 'bg-white border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={isVisited}
                    onChange={() => onToggleVisited(sight.id)}
                    className="mt-1 w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-500"
                  />
                  <div className="flex-1">
                    <h3 className={`font-semibold text-lg ${isVisited ? 'line-through text-gray-600' : 'text-gray-900'}`}>
                      {sight.name}
                    </h3>
                    <div className="flex gap-2 mt-1 mb-2">
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                        {sight.category}
                      </span>
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded">
                        {sight.location}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{sight.description}</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
