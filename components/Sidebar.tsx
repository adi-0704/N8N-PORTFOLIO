import React, { useState, useEffect } from 'react';
import { NodeData } from '../types';
import { X } from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
  isOpen: boolean;
  node: NodeData | null;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, node, onClose }) => {
  const [activeTab, setActiveTab] = useState<string>('');

  // Update active tab when node changes
  useEffect(() => {
    if (node && node.content.tabs.length > 0) {
      setActiveTab(node.content.tabs[0].id);
    }
  }, [node]);

  return (
    <div
      className={clsx(
        'fixed top-0 left-0 h-full w-[320px] bg-[#242830] border-r border-[#121417] shadow-2xl z-20 transform transition-transform duration-300 ease-in-out',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}
    >
      {node && (
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-gray-700">
            <div className="flex items-center gap-3">
              <node.icon size={20} className="text-[#50C878]" />
              <span className="text-white font-semibold text-lg">{node.label}</span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Tabs */}
          {node.content.tabs.length > 1 && (
            <div className="flex border-b border-gray-700">
              {node.content.tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={clsx(
                    'flex-1 py-3 text-sm font-medium transition-colors relative',
                    activeTab === tab.id ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                  )}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#50C878]" />
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
            {node.content.tabs.find(t => t.id === activeTab)?.content}
          </div>
        </div>
      )}
    </div>
  );
};
