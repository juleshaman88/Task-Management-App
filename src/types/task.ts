export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
  priority: TaskPriority;
  createdAt: string;
  updatedAt: string;
}

export interface TaskFormValues {
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
  priority: TaskPriority;
}

export interface AuthUser {
  name?: string;
  email?: string;
  picture?: string;
  [key: string]: unknown;
}

export type TaskValidationErrors = Partial<Record<keyof TaskFormValues, string>>;

export const validateTaskForm = (values: TaskFormValues): TaskValidationErrors => {
  const errors: TaskValidationErrors = {};

  if (!values.title.trim()) {
    errors.title = 'Title is required.';
  }

  if (values.description.trim().length < 5) {
    errors.description = 'Description must be at least 5 characters long.';
  }

  if (!values.dueDate) {
    errors.dueDate = 'A due date is required.';
  }

  return errors;
};
