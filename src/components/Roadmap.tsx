import React, { useState } from 'react';
import { Calendar, Circle, CheckCircle, Flame, Compass } from 'lucide-react';
import { companyRoadmap, RoadmapMilestone } from '../data';
import MagneticTiltCard from './MagneticTiltCard';

export default function Roadmap() {
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Investing' | 'Building' | 'Advisory'>('All');

  const filteredRoadmap = companyRoadmap.filter((milestone) => {
    if (selectedFilter === 'All') return true;
    return milestone.category === selectedFilter;
  });

  const getStatusIcon = (status: RoadmapMilestone['status']) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle size={14} className="text-white shrink-0" />;
      case 'Active':
        return <Flame size={14} className="text-white shrink-0 animate-pulse" />;
      case 'Upcoming':
        return <Compass size={14} className="text-gray-500 shrink-0" />;
    }
  };

  const getStatusColor = (status: RoadmapMilestone['status']) => {
    switch (status) {
      case 'Completed':
        return 'text-white border-white/40 bg-white/10';
      case 'Active':
        return 'text-white border-white bg-white/15 shadow-[0_0_8px_rgba(255,255,255,0.2)]';
      case 'Upcoming':
        return 'text-gray-500 border-white/5 bg-transparent';
    }
  };

  return (
    <div className="w-full space-y-8 pointer-events-auto">
      {/* Category filters */}
      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
        {['All', 'Investing', 'Building', 'Advisory'].map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter as any)}
            className={`px-5 py-2 text-xs md:text-sm rounded-lg font-medium border cursor-pointer transition-all ${
              selectedFilter === filter
                ? 'bg-white border-white text-black'
                : 'bg-black/40 border-white/10 text-gray-400 hover:border-white/20 hover:text-white'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Timeline Layout */}
      <div className="relative pl-6 md:pl-8 border-l border-white/10 space-y-12">
        {filteredRoadmap.map((item, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline node node element */}
            <div className="absolute -left-[31px] md:-left-[39px] top-1 bg-black p-1.5 rounded-full border border-white/10 group-hover:border-white/20 transition-all">
              <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center text-black">
                {getStatusIcon(item.status)}
              </div>
            </div>

            {/* Content card */}
            <MagneticTiltCard className="w-full">
              <div className="liquid-glass border border-white/10 p-6 rounded-2xl md:grid md:grid-cols-4 gap-6 items-start hover:border-white/20 transition-all duration-300">
                {/* Year & Category Left info block */}
                <div className="space-y-1 md:col-span-1 mb-3 md:mb-0">
                  <span className="text-xs font-mono text-gray-400 tracking-wider block">{item.year}</span>
                  <span className="text-sm font-semibold text-white block tracking-tight">{item.category}</span>
                  
                  {/* Status Badges */}
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider mt-2 border ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </div>

                {/* Title & Description Context block */}
                <div className="md:col-span-3 font-sans">
                  <h4 className="text-lg font-semibold text-white mb-2 tracking-tight group-hover:text-white transition-colors duration-200">
                    {item.title}
                  </h4>
                  <p className="text-sm md:text-base text-gray-300 leading-relaxed font-light select-text">
                    {item.description}
                  </p>
                </div>
              </div>
            </MagneticTiltCard>
          </div>
        ))}

        {filteredRoadmap.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            No milestones found for the selected category.
          </div>
        )}
      </div>
    </div>
  );
}
