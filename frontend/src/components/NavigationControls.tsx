import React from 'react';

interface NavigationControlsProps {
  onPrev: () => void;
  onNext: () => void;
  disabledPrev?: boolean;
  disabledNext?: boolean;
}

const NavigationControls: React.FC<NavigationControlsProps> = ({ onPrev, onNext, disabledPrev, disabledNext }) => {
  return (
    <div className="flex gap-2" aria-label="Navigation controls">
      <button
        onClick={onPrev}
        disabled={disabledPrev}
        className="px-3 py-1 rounded bg-gray-200"
        aria-label="前へ"
      >
        前へ
      </button>
      <button
        onClick={onNext}
        disabled={disabledNext}
        className="px-3 py-1 rounded bg-gray-200"
        aria-label="次へ"
      >
        次へ
      </button>
    </div>
  );
};

export default NavigationControls;
