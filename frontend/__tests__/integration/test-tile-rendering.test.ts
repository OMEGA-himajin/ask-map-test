import { render, screen } from '@testing-library/react';
import FloorMapCanvas from '../../src/components/FloorMapCanvas';

describe('タイル描画', () => {
  it('renders tiles on canvas', () => {
    render(<FloorMapCanvas floor={1} />);
    const canvas = screen.getByTestId('floor-map-canvas');
    expect(canvas).toBeInTheDocument();
    // ここでCanvasの描画内容を検証するロジックを追加予定
  });
});
