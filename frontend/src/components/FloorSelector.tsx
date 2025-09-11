import React from 'react';

interface FloorSelectorProps {
  currentFloor: number;
  onFloorChange: (floor: number) => void;
}

const FloorSelector: React.FC<FloorSelectorProps> = ({ currentFloor, onFloorChange }) => {
  return (
    <select value={currentFloor} onChange={e => onFloorChange(Number(e.target.value))} data-testid="floor-selector">
      <option value={1}>1階</option>
      <option value={2}>2階</option>
      <option value={3}>3階</option>
    </select>
  );
};

export default FloorSelector;
