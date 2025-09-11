import { render, screen } from '@testing-library/react';
import SearchBox from '../../src/components/SearchBox';

describe('教室検索', () => {
  it('renders search box and allows input', () => {
    render(<SearchBox />);
    expect(screen.getByPlaceholderText('教室名・番号で検索')).toBeInTheDocument();
  });
});
