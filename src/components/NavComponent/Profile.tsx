import styled from "styled-components";
import { User, Settings, ShieldCheck, LogOut } from "lucide-react";

const ProfileContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  color: white;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #ffffff11;
`;

const Avatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #135bec;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  h2 {
    margin: 0;
    font-size: 1.1rem;
  }
  span {
    color: #ffffff88;
    font-size: 0.85rem;
  }
`;

const MenuList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  &:last-child {
    margin-bottom: 1rem;
  }
`;

const MenuItem = styled.button`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #ffffff05;
  border: none;
  border-radius: 0.75rem;
  color: #fff;
  cursor: pointer;
  transition: background 0.2s;

  &:focus {
    outline: none;
  }

  &:hover {
    background: #ffffff11;
  }
`;

function Profile() {
  return (
    <ProfileContainer>
      <Header>
        <Avatar>
          <User size={32} color="white" />
        </Avatar>
        <UserInfo>
          <h2>Leonardo Correa</h2>
          <span>leonardo.dev@email.com</span>
        </UserInfo>
      </Header>

      <MenuList>
        <MenuItem>
          <Settings size={30} color="#135bec" /> Configurações
        </MenuItem>
        <MenuItem>
          <ShieldCheck size={30} color="#135bec" /> Privacidade
        </MenuItem>
        <MenuItem style={{ marginTop: "1rem", color: "#ff4444" }}>
          <LogOut size={30} /> Sair
        </MenuItem>
      </MenuList>
    </ProfileContainer>
  );
}

export default Profile;
