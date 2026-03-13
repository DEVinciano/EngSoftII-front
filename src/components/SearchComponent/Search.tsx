import styled from "styled-components";
import { Search } from "lucide-react";
import { useState } from "react";

const SearchContainer = styled.div`
  display: flex;
  position: fixed;
  top: 5%;
  left: 5%;
  right: 5%;
  justify-content: space-between;
  padding: 0.5rem;
  border-radius: 2rem;
  background-color: #101622;
  gap: 0.25rem;
  z-index: 1000;
  border: 1px solid #ffffff22;
`;

const SearchIconBtn = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const NavIcon = styled(Search)`
  color: #135bec;
  padding: 0.5rem;
`;

const NavInput = styled.input`
  width: 100%;
  background-color: transparent;
  border: none;
  color: #fff;
  font-weight: 500;
  font-size: 1rem;

  &:focus {
    outline: none;
  }
`;

interface SearchCompProps {
  onSearchResult: (lat: number, lon: number) => void;
}

function SearchComp({ onSearchResult }: SearchCompProps) {
  const [query, setQuery] = useState("");

  const handleSearch = async () => {
    if (!query) return;

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`,
      );
      const data = await response.json();
      if (data && data.length > 0) {
        const { lat, lon } = data[0];
        onSearchResult(parseFloat(lat), parseFloat(lon));
      } else {
        alert("Local não encontrado.");
      }
    } catch (error) {
      console.error("Search error:", error);
      alert("Erro ao buscar local.");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <SearchContainer>
      <SearchIconBtn onClick={handleSearch}>
        <NavIcon />
      </SearchIconBtn>
      <NavInput
        placeholder="Onde você quer ir?"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </SearchContainer>
  );
}

export default SearchComp;
