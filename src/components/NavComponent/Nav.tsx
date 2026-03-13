import { Fuel, HandFist, MapPin, Key, ShoppingCart, User } from "lucide-react";
import styled from "styled-components";
import PointsComp from "./PointsComp";
import { useEffect, useState } from "react";
import axios from "axios";
import Profile from "./Profile";

const SearchContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  position: fixed;
  bottom: 2.5%;
  left: 5%;
  right: 5%;
  padding: 1.5rem;
  border-radius: 2rem;
  background-color: #101622;
  gap: 0.25rem;
  height: 40%;
  z-index: 1000;
  border: 1px solid #ffffff22;
`;

const NavDivision = styled.div`
  height: 2px;
  width: 5rem;
  background: gray;
  cursor: pointer;
`;

const InfosContainer = styled.div`
  height: 100%;
  width: 100%;
  overflow: hidden;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 0rem;
  }
  &::-webkit-scrollbar-track {
    background: #0a0a0a;
  }
  &::-webkit-scrollbar-thumb {
    background: #135bec44;
    border-radius: 0.25rem;
  }
`;

const NavBar = styled.div`
  display: flex;
  justify-content: space-evenly;
  width: 100%;
  border-top: 1px solid #ffffff11;
`;

const NavItemButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  background: none;
  border: none;
  &:focus {
    outline: none;
  }
`;

interface NavProps {
  onSelectPoint: (lat: number, lon: number) => void;
}

function SearchComp({ onSelectPoint }: NavProps) {
  const [view, setView] = useState("MapPin");

  const [points] = useState([
    {
      id: 0,
      location: "Posto Shell",
      coords: [-24.0123, -46.4111] as [number, number],
      carro: "Peugeot 208",
      driver: "Leonardo Correa",
      plate: "STA4F48",
      distance: 1.8,
      time: 100,
      icon: Fuel,
    },
    {
      id: 1,
      location: "Localiza",
      coords: [-23.9999, -46.3999] as [number, number],
      carro: "Toyota Corolla",
      driver: "Mariana Silva",
      plate: "BRA2E19",
      distance: 3.5,
      time: 450,
      icon: Key,
    },
    {
      id: 2,
      location: "CT Aranha",
      coords: [-24.0053, -46.4011] as [number, number],
      carro: "Honda Civic",
      driver: "Ricardo Alves",
      plate: "KLO9I32",
      distance: 0.9,
      time: 120,
      icon: HandFist,
    },
    {
      id: 3,
      location: "Atacadão",
      coords: [-24.02, -46.42] as [number, number],
      carro: "Volkswagen Polo",
      driver: "Beatriz Souza",
      plate: "GPT5H11",
      distance: 2.2,
      time: 310,
      icon: ShoppingCart,
    },
  ]);

  const [navItems] = useState([
    {
      id: 0,
      icon: MapPin,
      name: "MapPin",
    },
    // {
    //   id: 1,
    //   icon: Car,
    //   name: "Rides",
    // },
    {
      id: 2,
      icon: User,
      name: "Profile",
    },
  ]);

  useEffect(() => {
    // axios
    //   .get("http://localhost:3000/Points")
    //   .then((response) => setPoints(response.data));

    axios
      .post("http://localhost:3000/api/maps", {
        query: "rua arnaldo vitulli 418",
      })
      .then((response) => console.log(response.data));

    // axios
    //   .get("https://api.openstreetmap.org/search?query=rua+arnaldo+vitulli+418")
    //   .then((response) => console.log(response.data));
  }, []);

  return (
    <SearchContainer>
      <NavDivision />
      <InfosContainer>
        {view == "MapPin" ? (
          points.map((point) => (
            <div
              key={point.id}
              onClick={() => onSelectPoint(point.coords[0], point.coords[1])}
              style={{ marginBottom: "1rem" }}
            >
              <PointsComp Point={point} />
            </div>
          ))
        ) : view == "Profile" ? (
          <Profile />
        ) : (
          view
        )}
      </InfosContainer>

      <NavBar>
        {navItems.map((navItem) => (
          <NavItemButton
            key={navItem.id}
            title={navItem.name}
            onClick={() => setView(navItem.name)}
          >
            <navItem.icon color={navItem.name == view ? "#135bec" : "gray"} />
          </NavItemButton>
        ))}
      </NavBar>
    </SearchContainer>
  );
}

export default SearchComp;
