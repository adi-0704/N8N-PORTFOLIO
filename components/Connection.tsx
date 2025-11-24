import React from 'react';
import { Connection as ConnectionType, NodeData } from '../types';
import { NODE_WIDTH, NODE_HEIGHT } from '../constants';

interface ConnectionProps {
  connection: ConnectionType;
  fromNode: NodeData;
  toNode: NodeData;
}

export const Connection: React.FC<ConnectionProps> = ({ fromNode, toNode }) => {
  // Calculate start (right side of fromNode) and end (left side of toNode)
  const startX = fromNode.x + NODE_WIDTH;
  const startY = fromNode.y + (NODE_HEIGHT / 2);
  const endX = toNode.x;
  const endY = toNode.y + (NODE_HEIGHT / 2);

  // Control points for Bezier curve (n8n style cubic bezier)
  // We want the line to exit horizontally and enter horizontally
  const controlOffset = Math.abs(endX - startX) * 0.5;
  
  const cp1X = startX + controlOffset;
  const cp1Y = startY;
  const cp2X = endX - controlOffset;
  const cp2Y = endY;

  const pathData = `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`;

  return (
    <g>
      {/* Background thicker line for better visibility/hover area */}
      <path
        d={pathData}
        fill="none"
        stroke="#121417"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* The visible animated dashed line */}
      <path
        d={pathData}
        fill="none"
        stroke="#6b7280" // gray-500
        strokeWidth="2"
        strokeDasharray="5,5"
        className="animate-dash" // Custom class defined in index.html
      />
    </g>
  );
};