const ProtectedPage: React.FC = () => {
  return (
    <div className="mx-auto py-4" style={{ maxWidth: '750px' }}>
      <h2 className="fw-bold text-dark mb-3">This is a Protected Page</h2>
      <p className="fs-5 text-dark">
        This page is here to ensure that you are logged in and everything has been authenticated for your session. This page is only accessible when you are logged in.
      </p>
    </div>
  );
};

export default ProtectedPage;