import { useAuth0 } from "@auth0/auth0-react";

const CallbackPage: React.FC = () => {
  const { error } = useAuth0();

  if (error) {
    return (
      <div className="alert alert-danger shadow-sm mt-4" role="alert">
        <h4 className="alert-heading fw-bold">Authentication Error</h4>
        <p className="mb-0">Oops... {error.message}</p>
      </div>
    );
  }

  return (
    <div className="text-center py-5">
      <div className="spinner-border text-success mb-3" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <h3 className="fw-bold text-secondary">Finalizing secure connection...</h3>
      <p className="text-muted">Please wait while we log you into your workspace dashboard.</p>
    </div>
  );
};

export default CallbackPage;