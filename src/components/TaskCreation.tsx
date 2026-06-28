import { useState } from 'react';
import { Button, Form, Alert, Card, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import type { TaskFormValues, TaskValidationErrors } from '../types/task';
import { validateTaskForm } from '../types/task';

const initialValues: TaskFormValues = {
  title: '',
  description: '',
  status: 'todo',
  dueDate: '',
  priority: 'medium',
};

const TaskCreation: React.FC = () => {
  const navigate = useNavigate();
  const { addTask } = useTasks();
  const [values, setValues] = useState<TaskFormValues>(initialValues);
  const [errors, setErrors] = useState<TaskValidationErrors>({});

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateTaskForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    addTask(values);
    setValues(initialValues);
    navigate('/tasks');
  };

  return (
    // Wraps the entire workflow inside a readable layout that fits nicely in the PageLayout container
    <Card className="shadow-sm border-0 p-4 mx-auto" style={{ maxWidth: '650px' }}>
      <Card.Body>
        <div className="mb-4">
          <h3 className="fw-bold text-success">Create a task</h3>
          <p className="text-muted mb-0">Add a new structured task item to your workspace workflow.</p>
        </div>

        <Form onSubmit={handleSubmit}>
          {/* Title Field */}
          <Form.Group className="mb-4" controlId="taskTitle">
            <Form.Label className="fw-semibold text-secondary small">Title</Form.Label>
            <Form.Control 
              name="title" 
              value={values.title} 
              onChange={handleChange} 
              size="lg"
              className="py-2.5 fs-6"
              placeholder="What needs to be done?"
            />
            {errors.title && <Alert variant="danger" className="py-2 px-3 mt-2 small">{errors.title}</Alert>}
          </Form.Group>

          {/* Description Field */}
          <Form.Group className="mb-4" controlId="taskDescription">
            <Form.Label className="fw-semibold text-secondary small">Description</Form.Label>
            <Form.Control 
              as="textarea" 
              rows={3}
              name="description" 
              value={values.description} 
              onChange={handleChange} 
              size="lg"
              className="py-2.5 fs-6"
              placeholder="Add more context or notes..."
            />
            {errors.description && <Alert variant="danger" className="py-2 px-3 mt-2 small">{errors.description}</Alert>}
          </Form.Group>

          {/* Inline Row for Status, Due Date, and Priority */}
          <Row>
            <Col md={6} className="mb-4">
              <Form.Group controlId="taskStatus">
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
              <Form.Group controlId="taskPriority">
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
              <Form.Group controlId="taskDueDate">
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

          {/* Prominent Full-Width Submission Field */}
          <Button 
            variant="success" 
            type="submit" 
            size="lg" 
            className="w-100 py-2.5 fw-bold shadow-sm mt-3"
          >
            Save task
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default TaskCreation;