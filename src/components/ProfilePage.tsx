import { useAuth0 } from '@auth0/auth0-react';
import { Alert, Card, Col, ListGroup, Row } from 'react-bootstrap';

const ProfilePage: React.FC = () => {
  const { user, isAuthenticated } = useAuth0();

  if (!isAuthenticated) {
    return <Alert variant="warning" className="shadow-sm">Please log in to view your profile.</Alert>;
  }

  if (!user) {
    return <Alert variant="info" className="shadow-sm">No profile information is available yet.</Alert>;
  }

  return (
    // p-4 adds solid internal breathing room, shadow-sm gives it a polished look
    <Card className="shadow-sm border-0 p-4">
      <Card.Body>
        {/* mb-4 separates the main user profile from the list group below */}
        <Row className="align-items-center mb-4 pb-3 border-bottom">
          {/* mb-3 mb-md-0 handles spacing on mobile views when the column stacks */}
          <Col md={3} className="text-center mb-3 mb-md-0">
            {user.picture && (
              <img 
                src={user.picture} 
                alt={user.name} 
                className="rounded-circle img-thumbnail shadow-sm" 
                width="120" 
                height="120" 
              />
            )}
          </Col>
          <Col md={9} className="text-center text-md-start">
            <h2 className="fw-bold mb-1 text-success">
              {user.name ?? 'Authenticated user'}
            </h2>
            <p className="text-muted mb-0 font-monospace">
              {user.email ?? 'No email available'}
            </p>
          </Col>
        </Row>

        {/* mb-3 gives the subtitle breathing room right above the list items */}
        <h4 className="fw-bold mb-3 text-secondary">Account Details</h4>
        
        {/* rounded makes the list group borders match the card nicely */}
        <ListGroup variant="flush" className="border rounded shadow-sm">
          {Object.entries(user).map(([key, value]) => (
            // d-flex structure makes the key/value pairs clean and scannable
            <ListGroup.Item key={key} className="py-3 px-4 d-flex flex-column flex-sm-row justify-content-between">
              <span className="fw-bold text-dark text-capitalize">{key.replace('_', ' ')}</span>
              <span className="text-muted text-break text-sm-end mt-1 mt-sm-0">
                {typeof value === 'string' ? value : JSON.stringify(value)}
              </span>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card.Body>
    </Card>
  );
};

export default ProfilePage;