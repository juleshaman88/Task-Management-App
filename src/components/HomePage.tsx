//Home-page.tsx
import { Col, Container } from "react-bootstrap";
import LoginButton from "./LoginButton";
import LogoutButton from "./LogoutButton";

const HomePage: React.FC = () => {
  return (
    <Container>
      <Col>
        <h1>Welcome to Your Personal To Do App</h1>
        <LoginButton />
        <LogoutButton />
        <RegisterButton />
      </Col>
    </Container>
  );
};

export default HomePage;