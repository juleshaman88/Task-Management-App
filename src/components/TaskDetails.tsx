import { Alert, Badge, Button, Card, Stack } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';

const TaskDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTaskById, closeTask, deleteTask } = useTasks();

  const task = id ? getTaskById(id) : undefined;

  if (!task) {
    return <Alert variant="warning" className="shadow-sm">Task not found.</Alert>;
  }

  const handleDelete = () => {
    deleteTask(task.id);
    navigate('/tasks');
  };

  const handleClose = () => {
    closeTask(task.id);
  };

  const getStatusVariant = (status: string) => {
    if (status === 'done') return 'success';
    if (status === 'in-progress') return 'primary';
    return 'secondary';
  };

  const getPriorityVariant = (priority: string) => {
    if (priority === 'high') return 'danger';
    if (priority === 'medium') return 'warning';
    return 'info';
  };

  return (
    <Card className="shadow-sm border-0 p-4 mx-auto" style={{ maxWidth: '750px' }}>
      <Card.Body>
        <Stack direction="horizontal" className="justify-content-between align-items-center flex-wrap gap-3 pb-3 mb-4 border-bottom">
          <div>
            <h2 className="fw-bold text-success mb-1">{task.title}</h2>
            <p className="text-muted mb-0 small">Created {task.createdAt.slice(0, 10)}</p>
          </div>
          
          <div className="d-flex gap-2 flex-wrap">
            <Link to={`/tasks/${task.id}/edit`} className="btn btn-outline-secondary px-3 py-2 fw-semibold btn-sm">
              Edit Task
            </Link>
            {task.status !== 'done' && (
              <Button variant="outline-success" size="sm" className="px-3 py-2 fw-semibold" onClick={handleClose}>
                Close Task
              </Button>
            )}
            <Button variant="outline-danger" size="sm" className="px-3 py-2 fw-semibold" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </Stack>

        <div className="mb-4 bg-light p-3 rounded border">
          <h5 className="text-secondary fw-semibold small text-uppercase tracking-wider mb-2">Description</h5>
          <p className="lead text-dark mb-0 fs-6" style={{ whiteSpace: 'pre-wrap' }}>
            {task.description || <span className="text-muted italic">No description provided for this task.</span>}
          </p>
        </div>

        <div className="d-flex gap-3 flex-wrap align-items-center mb-4">
          <Badge bg={getStatusVariant(task.status)} className="px-3 py-2 fs-6 text-capitalize shadow-sm">
            Status: {task.status}
          </Badge>
          <Badge bg="dark" className="px-3 py-2 fs-6 shadow-sm">
            Due {task.dueDate}
          </Badge>
          <Badge bg={getPriorityVariant(task.priority)} text={task.priority === 'medium' ? 'dark' : 'white'} className="px-3 py-2 fs-6 text-capitalize shadow-sm">
            Priority: {task.priority}
          </Badge>
        </div>

        <Stack direction="horizontal" className="justify-content-between align-items-center flex-wrap gap-3 pt-3 border-top mt-4">
          <p className="text-muted mb-0 small">
            <strong>Last updated:</strong> {task.updatedAt.slice(0, 10)}
          </p>
          <Link to="/tasks" className="btn btn-primary px-4 py-2 fw-bold shadow-sm">
            Back to Dashboard
          </Link>
        </Stack>
      </Card.Body>
    </Card>
  );
};

export default TaskDetails;