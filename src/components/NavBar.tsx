import { Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import AuthButton from './AuthButton';

const NavBar: React.FC = () => {
  const { isAuthenticated } = useAuth0();

  return (
    <Navbar bg="success" variant="dark" expand="lg" className="p-3 mb-4 rounded">
      <Navbar.Collapse id="basic-navbar-nav" className="d-flex justify-content-between align-items-center">
        
        {/* Added d-flex and gap-3 to enforce consistent spacing between all children */}
        <Nav className="d-flex align-items-center gap-3">
          <Nav.Link as={Link} to="/">
            Home
          </Nav.Link>
          
          {isAuthenticated && (
            <>
              <Nav.Link as={Link} to="/tasks">
                Tasks
              </Nav.Link>
              <Nav.Link as={Link} to="/tasks/new">
                New Task
              </Nav.Link>
              <Nav.Link as={Link} to="/profile">
                Profile
              </Nav.Link>
              <Nav.Link as={Link} to="/protected">
                Protected
              </Nav.Link>
            </>
          )}
          
          {!isAuthenticated && (
            <Nav.Link as={Link} to="/register">
              Register
            </Nav.Link>
          )}
        </Nav>
        
        <AuthButton />
      </Navbar.Collapse>
    </Navbar>
  );
};

export default NavBar;