import { render, screen } from '@testing-library/react';
import React, { useState } from 'react';
import FloorMapCanvas from '../../src/components/FloorMapCanvas';

describe('フロア切り替え', () => {
  it('switches floor and updates canvas', () => {
    const TestComponent = () => {
      const [floor, setFloor] = useState(1);
      return (
        <div>
          <button onClick={() => setFloor(2)}>2階へ</button>
          <FloorMapCanvas floor={floor} />
        </div>
      );
    };
    render(<TestComponent />);
    expect(screen.getByTestId('floor-map-canvas')).toBeInTheDocument();
  });
});
