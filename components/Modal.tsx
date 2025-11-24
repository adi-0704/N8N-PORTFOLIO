import React, { useState, useEffect } from 'react';
import { NodeData } from '../types';
import { X, ExternalLink } from 'lucide-react';
import clsx from 'clsx';

interface ModalProps {
  isOpen: boolean;
  node: NodeData | null;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, node, onClose }) => {
  const [activeTab, setActiveTab] = useState<string>('');

  useEffect(() => {
    if (node && node.content.tabs.length > 0) {
      setActiveTab(node.content.tabs[0].id);
    }
  }, [node]);

  if (!isOpen || !node) return null;

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#121417]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-2xl bg-[#242830] rounded-xl shadow-2xl border border-gray-700 overflow-hidden transform transition-all scale-100 opacity-100">
        
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-700 bg-[#1a1d23]">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-[#5DA8F8]/20 rounded text-[#5DA8F8]">
              <node.icon size={20} />
            </div>
            <div>
              <h2 className="text-white font-semibold text-lg leading-tight">{node.label}</h2>
              <p className="text-gray-500 text-xs">{node.subLabel}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <button className="text-xs flex items-center gap-1 text-[#5DA8F8] hover:underline">
                Open Project <ExternalLink size={12}/>
             </button>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-700 bg-[#242830] px-6">
          {node.content.tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                'px-4 py-3 text-sm font-medium transition-colors relative',
                activeTab === tab.id ? 'text-[#5DA8F8]' : 'text-gray-500 hover:text-gray-300'
              )}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#5DA8F8]" />
              )}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 min-h-[300px] max-h-[60vh] overflow-y-auto no-scrollbar bg-[#242830]">
           {node.content.tabs.find(t => t.id === activeTab)?.content}
        </div>
      </div>
    </div>
  );
};
