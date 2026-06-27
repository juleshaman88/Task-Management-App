//AuthenticationGuard.tsx
import { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";

type AuthenticationGuardProps = {
    component: React.ComponentType;
}

const AuthenticationGuard: React.FC<AuthenticationGuardProps> = ({ component: Component }) => {
    const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            loginWithRedirect();
        }
    }, [isAuthenticated, isLoading, loginWithRedirect]);

    if (isLoading) {
        return <div>Redirecting you to the login page...</div>;
    }

    if (!isAuthenticated) {
        return null;
    }

    return <Component />;
};

export default AuthenticationGuard;