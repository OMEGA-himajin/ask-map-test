import React, { useEffect, useRef } from 'react';
import type { FloorMap } from '../types/floor-map';
import { TileType } from '../types/tile-type';

interface FloorMapCanvasProps {
  floorMap: FloorMap;
}

const TILE_SIZE = 20;

const tileColors = {
  [TileType.CORRIDOR]: '#f5f5f5',
  [TileType.WALL_ROOM]: '#333',
  [TileType.ENTRANCE]: '#1976d2',
  [TileType.NAVIGATION]: '#43a047',
};

const FloorMapCanvas: React.FC<FloorMapCanvasProps> = ({ floorMap }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < floorMap.height; y++) {
      for (let x = 0; x < floorMap.width; x++) {
        const tile = floorMap.tiles[y]?.[x] ?? TileType.CORRIDOR;
        ctx.fillStyle = tileColors[tile as keyof typeof tileColors] || '#ccc';
        ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
      }
    }
  }, [floorMap]);

  return (
    <canvas
      ref={canvasRef}
      width={floorMap.width * TILE_SIZE}
      height={floorMap.height * TILE_SIZE}
      style={{ border: '1px solid #aaa', width: '100%', height: 'auto' }}
      aria-label={`Floor ${floorMap.floor} map`}
    />
  );
};

export default FloorMapCanvas;
