import styled from "styled-components";
import SearchComp from "./components/SearchComponent/Search";
import Nav from "./components/NavComponent/Nav";
import MapComponent from "./components/MapComponent/Map";
import { useState } from "react";

const AppContainer = styled.div`
  height: 100dvh;
  width: 100dvw;
  background-color: transparent;
  overflow: hidden;
  position: relative;
  z-index: 1;
  pointer-events: none; // Allows clicks to pass through to the map background

  // Ensure children can catch pointer events
  & > * {
    pointer-events: auto;
  }
`;

function App() {
  const [route, setRoute] = useState<{
    start: [number, number];
    end?: [number, number];
  }>({
    start: [-24.0091116, -46.4286553], // Initial "user" position
  });

  const handleSearchResult = (lat: number, lon: number) => {
    setRoute((prev) => ({ ...prev, end: [lat, lon] }));
  };

  return (
    <>
      <MapComponent start={route.start} end={route.end} />
      <AppContainer>
        <SearchComp onSearchResult={handleSearchResult} />
        <Nav onSelectPoint={handleSearchResult} />
      </AppContainer>
    </>
  );
}

export default App;
