import React, { useState } from 'react';
import FloorMapCanvas from '../components/FloorMapCanvas';
import FloorSelector from '../components/FloorSelector';
import SearchBox from '../components/SearchBox';
import NavigationControls from '../components/NavigationControls';
import type { FloorMap } from '../types/floor-map';

// ダミーデータ（本来はAPIから取得）
const floorMaps: FloorMap[] = [
  require('../data/floors/floor-1.json'),
  require('../data/floors/floor-2.json'),
  require('../data/floors/floor-3.json'),
];

const App: React.FC = () => {
  const [currentFloor, setCurrentFloor] = useState(1);
  const [searchResult, setSearchResult] = useState<string>('');

  const handleFloorChange = (floor: number) => setCurrentFloor(floor);
  const handleSearch = (query: string) => setSearchResult(query);
  const handlePrev = () => setCurrentFloor(f => Math.max(1, f - 1));
  const handleNext = () => setCurrentFloor(f => Math.min(3, f + 1));

  const floorMap = floorMaps.find(fm => fm.floor === currentFloor) ?? floorMaps[0];

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">文化祭フロアマップナビゲーション</h1>
      <FloorSelector currentFloor={currentFloor} floors={[1,2,3]} onFloorChange={handleFloorChange} />
      <SearchBox onSearch={handleSearch} />
      <NavigationControls onPrev={handlePrev} onNext={handleNext} disabledPrev={currentFloor === 1} disabledNext={currentFloor === 3} />
      <div className="mt-4">
        <FloorMapCanvas floorMap={floorMap} />
      </div>
      {searchResult && <div className="mt-2">検索: {searchResult}</div>}
    </main>
  );
};

export default App;
