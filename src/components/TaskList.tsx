import { Badge, Button, ListGroup, Stack, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import type { Task } from '../types/task';

const TaskList: React.FC = () => {
  const { tasks, closeTask, deleteTask, selectTask, selectedTaskId } = useTasks();

  const handleDelete = (task: Task) => {
    deleteTask(task.id);
  };

  const handleClose = (task: Task) => {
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
    <Card className="shadow-sm border-0 p-4 mx-auto" style={{ maxWidth: '900px' }}>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
          <div>
            <h3 className="fw-bold text-success mb-1">Task Dashboard</h3>
            <p className="text-muted small mb-0">Overview and management layout for your pending work.</p>
          </div>
          <Link to="/tasks/new" className="btn btn-success px-4 py-2 fw-bold shadow-sm">
            + Create Task
          </Link>
        </div>

        {tasks.length === 0 ? (
          <div className="text-center text-muted py-5">
            <p className="fs-5 mb-0">No tasks created yet. Get started by creating your first task above!</p>
          </div>
        ) : (
          <ListGroup className="shadow-sm rounded border">
            {tasks.map((task) => (
              <ListGroup.Item
                key={task.id}
                active={selectedTaskId === task.id}
                action
                onClick={() => selectTask(task.id)}
                className="p-3"
              >
                <Stack direction="horizontal" className="justify-content-between align-items-center flex-wrap gap-3">
                  <div>
                    <h5 className={`fw-bold mb-1 ${selectedTaskId === task.id ? 'text-white' : 'text-dark'}`}>
                      {task.title}
                    </h5>
                    <p className={`mb-2 small ${selectedTaskId === task.id ? 'text-white-50' : 'text-muted'}`}>
                      {task.description.length > 80 ? `${task.description.slice(0, 80)}...` : task.description}
                    </p>
                    
                    <div className="d-flex gap-2 flex-wrap">
                      <Badge bg={getStatusVariant(task.status)} className="px-2 py-1.5 text-capitalize text-white">
                        {task.status}
                      </Badge>
                      <Badge bg={selectedTaskId === task.id ? 'light' : 'dark'} text={selectedTaskId === task.id ? 'dark' : 'white'} className="px-2 py-1.5">
                        Due {task.dueDate}
                      </Badge>
                      <Badge bg={getPriorityVariant(task.priority)} text={task.priority === 'medium' && selectedTaskId !== task.id ? 'dark' : 'white'} className="px-2 py-1.5 text-capitalize">
                        {task.priority}
                      </Badge>
                    </div>
                  </div>

                  <div className="d-flex gap-2 flex-wrap ms-auto">
                    <Link 
                      to={`/tasks/${task.id}`} 
                      className={`btn btn-sm px-3 py-1.5 fw-semibold ${selectedTaskId === task.id ? 'btn-light text-primary' : 'btn-outline-primary'}`}
                    >
                      View
                    </Link>
                    <Link 
                      to={`/tasks/${task.id}/edit`} 
                      className={`btn btn-sm px-3 py-1.5 fw-semibold ${selectedTaskId === task.id ? 'btn-light text-secondary' : 'btn-outline-secondary'}`}
                    >
                      Edit
                    </Link>
                    {task.status !== 'done' && (
                      <Button 
                        variant={selectedTaskId === task.id ? 'light' : 'outline-success'} 
                        size="sm" 
                        className={`px-3 py-1.5 fw-semibold ${selectedTaskId === task.id ? 'text-success' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClose(task);
                        }}
                      >
                        Close
                      </Button>
                    )}
                    <Button 
                      variant={selectedTaskId === task.id ? 'danger' : 'outline-danger'} 
                      size="sm" 
                      className={`px-3 py-1.5 fw-semibold ${selectedTaskId === task.id ? 'border-white text-white' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation(); 
                        handleDelete(task);
                      }}
                    >
                      Delete
                    </Button>
                  </div>
                </Stack>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card.Body>
    </Card>
  );
};

export default TaskList;