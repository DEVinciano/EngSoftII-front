import type { LucideIcon } from "lucide-react";
import styled from "styled-components";

const Icon = ({ Icon, className }: { Icon: any; className?: string }) => (
  <Icon className={className} />
);

const PointContainer = styled.div`
  display: flex;
  align-items: flex-start;
  padding: 0.5rem;
  gap: 1rem;
  background: #ffffff05;
  border: none;
  border-radius: 0.75rem;
  color: #fff;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #ffffff11;
  }
`;

const PointIcon = styled(Icon)`
  padding: 0.5rem;
  background: #135bec22;
  border-radius: 100%;
  color: #135bec;
`;

const PointLocation = styled.span`
  font-weight: 500;
`;

const PointInfosContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const PointInfos = styled.div`
  display: flex;
  font-size: 0.875rem;
  gap: 0.5rem;
  align-items: center;
  color: #ffffff88;
`;

const PointInfosDivision = styled.div`
  background: #ffffff88;
  border-radius: 100%;
  width: 4px;
  height: 4px;
`;

interface PointsProps {
  id: number;
  location: string;
  carro: string;
  driver: string;
  plate: string;
  time: number;
  icon: LucideIcon;
  distance: number;
}

function RidesComp({ Point }: { Point: PointsProps }) {
  return (
    <PointContainer>
      <PointIcon Icon={Point.icon} />
      <PointInfosContainer>
        <PointLocation>{Point.location}</PointLocation>
        <PointInfos>
          <span>{Point.distance}km</span>
          <PointInfosDivision />
          <span>{Math.round(Point.time / 60)}min</span>
        </PointInfos>
      </PointInfosContainer>
    </PointContainer>
  );
}

export default RidesComp;
