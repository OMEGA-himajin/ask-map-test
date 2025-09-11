import { render, screen } from '@testing-library/react';
import NavigationControls from '../../src/components/NavigationControls';

describe('経路計算', () => {
  it('renders navigation controls', () => {
    render(<NavigationControls />);
    expect(screen.getByTestId('navigation-controls')).toBeInTheDocument();
  });
});
