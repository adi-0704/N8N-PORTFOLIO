import React, { useState, useRef, useEffect, useCallback } from 'react';
import { NODES, CONNECTIONS } from './constants';
import { Node } from './components/Node';
import { Connection } from './components/Connection';
import { Sidebar } from './components/Sidebar';
import { Modal } from './components/Modal';
import { Background } from './components/Background';
import { ViewState, NodeData } from './types';
import { MousePointer2 } from 'lucide-react';

const App: React.FC = () => {
  // State for canvas view (Pan & Zoom)
  const [viewState, setViewState] = useState<ViewState>({ x: 0, y: 0, scale: 1 });
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });

  // UI State
  const [activeNodeId, setActiveNodeId] = useState<string | null>('start'); // Default to 'start' node
  const [activeNode, setActiveNode] = useState<NodeData | null>(NODES.find(n => n.id === 'start') || null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Sync activeNode object when ID changes
  useEffect(() => {
    const node = NODES.find(n => n.id === activeNodeId) || null;
    setActiveNode(node);
  }, [activeNodeId]);

  // --- Pan & Zoom Logic ---

  const handleWheel = (e: React.WheelEvent) => {
    // Zoom logic
    e.preventDefault(); // This might not work in React synthetic event if not passive, but strictly speaking typically needs ref binding
    // For simplicity in this implementation, we allow default browser scroll if we can't stop it easily, 
    // but we add a ref listener below to be safe.
    
    const scaleSensitivity = 0.001;
    const newScale = Math.min(Math.max(viewState.scale - e.deltaY * scaleSensitivity, 0.1), 3);
    
    // Zoom focusing on center would require more math, doing simple scale for now
    setViewState(prev => ({
      ...prev,
      scale: newScale
    }));
  };

  // Attach non-passive listener for wheel to prevent browser zoom/scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const scaleSensitivity = -0.001; // Negative because deltaY is positive when scrolling down (zoom out typically)
      // Actually standard is: Scroll Down -> deltaY > 0 -> Zoom Out. Scroll Up -> deltaY < 0 -> Zoom In.
      
      setViewState(prev => {
        const delta = e.deltaY;
        const zoomFactor = 1 - delta * 0.001;
        const newScale = Math.min(Math.max(prev.scale * zoomFactor, 0.2), 3);
        return { ...prev, scale: newScale };
      });
    };

    container.addEventListener('wheel', onWheel, { passive: false });
    return () => container.removeEventListener('wheel', onWheel);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    // Middle mouse or Left mouse on background starts drag
    if (e.button === 0 || e.button === 1) {
      setIsDragging(true);
      setLastMousePos({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const dx = e.clientX - lastMousePos.x;
      const dy = e.clientY - lastMousePos.y;
      setViewState(prev => ({
        ...prev,
        x: prev.x + dx,
        y: prev.y + dy
      }));
      setLastMousePos({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // --- Node Interaction Logic ---

  const handleNodeClick = (id: string) => {
    setActiveNodeId(id);
  };

  const handleCloseUI = () => {
    setActiveNodeId(null);
  };

  // Determine which UI to show based on Node Type
  const isSidebarOpen = !!activeNode && (activeNode.type === 'start' || activeNode.type === 'end');
  const isModalOpen = !!activeNode && activeNode.type === 'action';

  return (
    <div className="relative w-screen h-screen bg-[#121417] overflow-hidden text-white font-sans">
      
      {/* Infinite Canvas Container */}
      <div 
        ref={containerRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <Background viewState={viewState} />

        {/* Transformed Content Layer */}
        <div 
          className="absolute origin-top-left transition-transform duration-75 ease-out will-change-transform"
          style={{
            transform: `translate(${viewState.x}px, ${viewState.y}px) scale(${viewState.scale})`,
          }}
        >
          {/* SVG Connection Layer */}
          <svg 
            className="absolute top-0 left-0 overflow-visible pointer-events-none"
            style={{ width: '1px', height: '1px' }} // SVG canvas is infinite effectively
          >
            {CONNECTIONS.map(conn => {
              const fromNode = NODES.find(n => n.id === conn.source);
              const toNode = NODES.find(n => n.id === conn.target);
              if (!fromNode || !toNode) return null;
              return (
                <Connection 
                  key={conn.id} 
                  connection={conn} 
                  fromNode={fromNode} 
                  toNode={toNode} 
                />
              );
            })}
          </svg>

          {/* Nodes Layer */}
          {NODES.map(node => (
            <Node 
              key={node.id} 
              data={node} 
              isActive={activeNodeId === node.id}
              onClick={handleNodeClick}
            />
          ))}
        </div>
      </div>

      {/* UI Overlays */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        node={activeNode} 
        onClose={handleCloseUI} 
      />

      <Modal 
        isOpen={isModalOpen} 
        node={activeNode} 
        onClose={handleCloseUI} 
      />

      {/* Controls / Info Overlay */}
      <div className="fixed bottom-6 right-6 flex flex-col items-end gap-2 pointer-events-none">
        <div className="bg-[#242830] border border-gray-700 p-2 rounded-lg shadow-lg flex items-center gap-2 text-xs text-gray-400 pointer-events-auto">
            <MousePointer2 size={14} />
            <span>Drag to Pan • Scroll to Zoom</span>
        </div>
        <div className="bg-[#242830] border border-gray-700 px-3 py-1 rounded-full shadow-lg text-xs font-mono text-gray-500">
           Zoom: {Math.round(viewState.scale * 100)}%
        </div>
      </div>

    </div>
  );
};

export default App;
