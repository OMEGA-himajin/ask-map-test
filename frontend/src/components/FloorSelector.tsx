import React from 'react';

interface FloorSelectorProps {
  currentFloor: number;
  floors: number[];
  onFloorChange: (floor: number) => void;
}

const FloorSelector: React.FC<FloorSelectorProps> = ({ currentFloor, floors, onFloorChange }) => {
  return (
    <div className="flex gap-2 items-center" aria-label="Floor selector">
      {floors.map(floor => (
        <button
          key={floor}
          className={`px-3 py-1 rounded ${floor === currentFloor ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          onClick={() => onFloorChange(floor)}
          aria-pressed={floor === currentFloor}
        >
          {floor}階
        </button>
      ))}
    </div>
  );
};

export default FloorSelector;
