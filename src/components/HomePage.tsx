import { Col, Container, Row, Stack } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import AuthButton from './AuthButton';

const RegisterLink = () => <Link to="/register" className="btn btn-outline-secondary px-4">Register</Link>;
const TasksLink = () => <Link to="/tasks" className="btn btn-primary px-4">View tasks</Link>;

const HomePage: React.FC = () => {
  return (
    <Container className="d-flex align-items-center justify-content-center min-vh-75">
      <Row className="text-center justify-content-center w-100">
        <Col md={8} lg={6}>
          <h1 className="display-4 fw-bold mb-4 text-success">
            Welcome to your task dashboard
          </h1>
          
          <p className="lead text-muted mb-4">
            Manage your work, track progress, and stay organized with a typed task workflow.
          </p>
          
          <Stack direction="horizontal" gap={3} className="justify-content-center flex-wrap">
            <AuthButton />
            <RegisterLink />
            <TasksLink />
          </Stack>
        </Col>
      </Row>
    </Container>
  );
};

export default HomePage;