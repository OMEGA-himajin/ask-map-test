import React from 'react';

interface FloorMapCanvasProps {
  floor: number;
}

const FloorMapCanvas: React.FC<FloorMapCanvasProps> = ({ floor }) => {
  return (
    <canvas data-testid="floor-map-canvas" width={800} height={600} />
  );
};

export default FloorMapCanvas;
