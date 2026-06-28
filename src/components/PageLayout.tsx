import { Container } from 'react-bootstrap';
import { Outlet } from 'react-router-dom'; // 1. Check this import
import NavBar from './NavBar';

const PageLayout: React.FC = () => {
  return (
    <Container className="d-flex flex-column min-vh-100 py-4">
      <NavBar />
      <main className="flex-grow-1 d-flex flex-column justify-content-center mt-2">
        <Outlet /> 
      </main>
    </Container>
  );
};

export default PageLayout;