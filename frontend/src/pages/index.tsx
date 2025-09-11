import React, { useState } from 'react';
import FloorMapCanvas from '../components/FloorMapCanvas';
import FloorSelector from '../components/FloorSelector';
import SearchBox from '../components/SearchBox';
import NavigationControls from '../components/NavigationControls';

const App: React.FC = () => {
  const [floor, setFloor] = useState(1);
  return (
    <main>
      <FloorSelector currentFloor={floor} onFloorChange={setFloor} />
      <FloorMapCanvas floor={floor} />
      <SearchBox />
      <NavigationControls />
    </main>
  );
};

export default App;
