import React from 'react';
import { ViewState } from '../types';

export const Background: React.FC<{ viewState: ViewState }> = ({ viewState }) => {
  // We create a dot pattern.
  // The spacing of dots is 20px.
  // We offset the background position based on viewState x/y to simulate movement.
  
  const gridSize = 20 * viewState.scale;
  const dotSize = 1.5 * viewState.scale;
  
  return (
    <div 
      className="absolute inset-0 pointer-events-none opacity-30"
      style={{
        backgroundImage: `radial-gradient(#555 ${dotSize}px, transparent ${dotSize}px)`,
        backgroundSize: `${gridSize}px ${gridSize}px`,
        backgroundPosition: `${viewState.x}px ${viewState.y}px`,
      }}
    />
  );
};
