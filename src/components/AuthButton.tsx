import { useAuth0 } from '@auth0/auth0-react';
import { Button } from 'react-bootstrap';

const AuthButton: React.FC = () => {
  const { isAuthenticated, isLoading, loginWithRedirect, logout } = useAuth0();

  const handleLogin = async () => {
    await loginWithRedirect({
      appState: { returnTo: '/profile' },
      authorizationParams: { prompt: 'login' },
    });
  };

  const handleLogout = () => {
    logout({
      logoutParams: {
        returnTo: "http://localhost:5173/",
      },
    });
  };

  if (isLoading) {
    return (
      <Button variant="secondary" disabled>
        Loading...
      </Button>
    );
  }

  return isAuthenticated ? (
    <Button variant="success" onClick={handleLogout}>
      Log Out
    </Button>
  ) : (
    <Button variant="primary" onClick={handleLogin}>
      Log In
    </Button>
  );
};

export default AuthButton;
