import React from 'react';
import { NodeData } from '../types';
import { NODE_WIDTH, NODE_HEIGHT } from '../constants';
import clsx from 'clsx';
import { Play } from 'lucide-react';

interface NodeProps {
  data: NodeData;
  isActive: boolean;
  onClick: (id: string) => void;
}

export const Node: React.FC<NodeProps> = ({ data, isActive, onClick }) => {
  const { type, label, subLabel, icon: Icon, x, y } = data;

  // Colors based on type
  const typeColors = {
    start: 'border-[#50C878]', // Green
    action: 'border-[#5DA8F8]', // Blue
    end: 'border-[#EA4B71]',   // Pink
  };

  const iconColors = {
    start: 'text-[#50C878]',
    action: 'text-[#5DA8F8]',
    end: 'text-[#EA4B71]',
  };

  return (
    <div
      className={clsx(
        'absolute rounded-lg shadow-lg cursor-pointer transition-all duration-200 group hover:scale-105',
        'bg-[#242830] border-t-4 hover:shadow-xl hover:shadow-black/40',
        typeColors[type],
        isActive ? 'ring-2 ring-white/20' : ''
      )}
      style={{
        left: x,
        top: y,
        width: NODE_WIDTH,
        height: NODE_HEIGHT,
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick(data.id);
      }}
    >
      {/* Connection Dots - Input (Left) */}
      {type !== 'start' && (
        <div className="absolute left-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full border-2 border-[#121417]" />
      )}

      {/* Connection Dots - Output (Right) */}
      {type !== 'end' && (
        <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-[#50C878] rounded-full border-2 border-[#121417]" />
      )}

      {/* Content */}
      <div className="flex items-center h-full px-4">
        <div className={clsx('p-2 rounded-lg bg-[#1a1d23] mr-4', iconColors[type])}>
          <Icon size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white font-semibold text-sm truncate">{label}</div>
          {subLabel && <div className="text-gray-400 text-xs truncate mt-0.5">{subLabel}</div>}
        </div>
        
        {/* Hover Action Icon (Simulating n8n execute) */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-white ml-2">
          <Play size={14} fill="currentColor" />
        </div>
      </div>
    </div>
  );
};