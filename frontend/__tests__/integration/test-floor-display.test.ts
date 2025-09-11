import { render, screen } from '@testing-library/react';
import FloorMapCanvas from '../../src/components/FloorMapCanvas';

describe('フロアマップ表示', () => {
  it('renders floor map canvas', () => {
    render(<FloorMapCanvas floor={1} />);
    expect(screen.getByTestId('floor-map-canvas')).toBeInTheDocument();
  });
});
