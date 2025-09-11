import React, { useState } from 'react';

interface SearchBoxProps {
  onSearch: (query: string) => void;
}

const SearchBox: React.FC<SearchBoxProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2" role="search">
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="教室名・番号を検索"
        className="border px-2 py-1 rounded"
        aria-label="教室検索"
      />
      <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded">検索</button>
    </form>
  );
};

export default SearchBox;
