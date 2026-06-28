import { useEffect, useState } from 'react';
import { Alert, Button, Form, Card, Row, Col, Stack } from 'react-bootstrap';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import type { TaskFormValues, TaskValidationErrors } from '../types/task';
import { validateTaskForm } from '../types/task';

const TaskEditing: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getTaskById, updateTask } = useTasks();
  const [values, setValues] = useState<TaskFormValues | null>(null);
  const [errors, setErrors] = useState<TaskValidationErrors>({});

  useEffect(() => {
    if (!id) {
      return;
    }

    const task = getTaskById(id);
    if (task) {
      setValues({
        title: task.title,
        description: task.description,
        status: task.status,
        dueDate: task.dueDate,
        priority: task.priority,
      });
    }
  }, [getTaskById, id]);

  if (!values) {
    return <Alert variant="warning" className="shadow-sm">Task not found.</Alert>;
  }

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setValues((current) => (current ? { ...current, [name]: value } : current));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateTaskForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (id) {
      updateTask(id, values);
      navigate('/tasks');
    }
  };

  return (
    <Card className="shadow-sm border-0 p-4 mx-auto" style={{ maxWidth: '650px' }}>
      <Card.Body>
        <div className="mb-4">
          <h3 className="fw-bold text-success">Edit task</h3>
          <p className="text-muted mb-0">Modify the settings or information fields for this entry record.</p>
        </div>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-4" controlId="editTitle">
            <Form.Label className="fw-semibold text-secondary small">Title</Form.Label>
            <Form.Control 
              name="title" 
              value={values.title} 
              onChange={handleChange} 
              size="lg"
              className="py-2.5 fs-6"
            />
            {errors.title && <Alert variant="danger" className="py-2 px-3 mt-2 small">{errors.title}</Alert>}
          </Form.Group>

          <Form.Group className="mb-4" controlId="editDescription">
            <Form.Label className="fw-semibold text-secondary small">Description</Form.Label>
            <Form.Control 
              as="textarea" 
              rows={3}
              name="description" 
              value={values.description} 
              onChange={handleChange} 
              size="lg"
              className="py-2.5 fs-6"
            />
            {errors.description && <Alert variant="danger" className="py-2 px-3 mt-2 small">{errors.description}</Alert>}
          </Form.Group>

          <Row>
            <Col md={6} className="mb-4">
              <Form.Group controlId="editStatus">
                <Form.Label className="fw-semibold text-secondary small">Status</Form.Label>
                <Form.Select 
                  name="status" 
                  value={values.status} 
                  onChange={handleChange}
                  size="lg"
                  className="py-2.5 fs-6"
                >
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6} className="mb-4">
              <Form.Group controlId="editPriority">
                <Form.Label className="fw-semibold text-secondary small">Priority</Form.Label>
                <Form.Select 
                  name="priority" 
                  value={values.priority} 
                  onChange={handleChange}
                  size="lg"
                  className="py-2.5 fs-6"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={10} className="mb-4">
              <Form.Group controlId="editDueDate">
                <Form.Label className="fw-semibold text-secondary small">Due Date</Form.Label>
                <Form.Control 
                  type="date" 
                  name="dueDate" 
                  value={values.dueDate} 
                  onChange={handleChange} 
                  size="lg"
                  className="py-2.5 fs-6"
                />
                {errors.dueDate && <Alert variant="danger" className="py-2 px-3 mt-2 small">{errors.dueDate}</Alert>}
              </Form.Group>
            </Col>
          </Row>

          <Stack direction="horizontal" gap={3} className="mt-3">
            <Link to={`/tasks/${id}`} className="btn btn-outline-secondary size-lg w-50 py-2.5 fw-bold">
              Cancel
            </Link>
            <Button 
              variant="success" 
              type="submit" 
              size="lg" 
              className="w-50 py-2.5 fw-bold shadow-sm"
            >
              Update task
            </Button>
          </Stack>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default TaskEditing;