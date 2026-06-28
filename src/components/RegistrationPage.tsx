import { Button, Form, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const RegistrationPage: React.FC = () => {
  return (
    <Card className="shadow-sm border-0 p-4 mx-auto" style={{ maxWidth: '480px' }}>
      <Card.Body>
        <div className="mb-4">
          <h3 className="fw-bold text-success">Register</h3>
          <p className="text-muted mb-0">Create an account to manage your tasks securely.</p>
        </div>

        <Form>
          <Form.Group className="mb-4" controlId="formEmail">
            <Form.Label className="fw-semibold text-secondary small">Email Address</Form.Label>
            <Form.Control 
              type="email" 
              placeholder="name@example.com" 
              size="lg"
              className="py-2.5 fs-6" 
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="formPassword">
            <Form.Label className="fw-semibold text-secondary small">Password</Form.Label>
            <Form.Control 
              type="password" 
              placeholder="Enter password" 
              size="lg"
              className="py-2.5 fs-6"
            />
          </Form.Group>

          <Button 
            variant="success" 
            type="submit" 
            size="lg" 
            className="w-100 py-2.5 fw-bold shadow-sm mt-2"
          >
            Create account
          </Button>
        </Form>

        <div className="text-center mt-4 pt-2 border-top">
          <p className="text-muted mb-0">
            Already have an account? <Link to="/" className="text-success fw-semibold text-decoration-none">Sign in</Link>
          </p>
        </div>
      </Card.Body>
    </Card>
  );
};

export default RegistrationPage;