import { withAuthenticationRequired } from '@auth0/auth0-react';
import React from 'react';

interface AuthenticationGuardProps {
  component: React.ComponentType<object>;
}

export const AuthenticationGuard: React.FC<AuthenticationGuardProps> = ({ component }) => {
  const GuardedComponent = withAuthenticationRequired(component, {
    onRedirecting: () => (
      <div className="d-flex justify-content-center align-items-center pt-5">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading profile...</span>
        </div>
      </div>
    ),
  });

  return <GuardedComponent />;
};

export default AuthenticationGuard;