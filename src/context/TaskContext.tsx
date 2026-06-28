import { createContext, useContext, useMemo, useState, type ReactNode, useCallback } from 'react';
import type { Task, TaskFormValues, TaskStatus } from '../types/task';

const STORAGE_KEY = 'task-mgmt-tasks';

interface TaskContextValue {
  tasks: Task[];
  selectedTaskId: string | null;
  addTask: (values: TaskFormValues) => void;
  updateTask: (id: string, values: TaskFormValues) => void;
  closeTask: (id: string) => void;
  deleteTask: (id: string) => void;
  selectTask: (id: string | null) => void;
  getTaskById: (id: string) => Task | undefined;
}

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Plan project milestones',
    description: 'Outline the milestones and deliverables for the first sprint.',
    status: 'todo',
    dueDate: '2026-07-01',
    priority: 'high',
    createdAt: '2026-06-20',
    updatedAt: '2026-06-20',
  },
  {
    id: '2',
    title: 'Review authentication flow',
    description: 'Verify the Auth0 redirect and protected routes work correctly.',
    status: 'in-progress',
    dueDate: '2026-06-30',
    priority: 'medium',
    createdAt: '2026-06-21',
    updatedAt: '2026-06-22',
  },
];

const loadTasks = (): Task[] => {
  if (typeof window === 'undefined') {
    return initialTasks;
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return initialTasks;
  }

  try {
    const parsed = JSON.parse(stored) as Task[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialTasks;
  } catch {
    return initialTasks;
  }
};

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(() => {
    const loaded = loadTasks();
    return loaded[0]?.id ?? null;
  });

  const addTask = useCallback((values: TaskFormValues) => {
    const now = new Date().toISOString();
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: values.title,
      description: values.description,
      status: values.status,
      dueDate: values.dueDate,
      priority: values.priority,
      createdAt: now,
      updatedAt: now,
    };

    setTasks((current) => {
      const nextTasks = [newTask, ...current];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
      return nextTasks;
    });
    setSelectedTaskId(newTask.id);
  }, []);

  const updateTask = useCallback((id: string, values: TaskFormValues) => {
    setTasks((current) => {
      const nextTasks = current.map((task) =>
        task.id === id
          ? { ...task, ...values, updatedAt: new Date().toISOString() }
          : task,
      );
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
      return nextTasks;
    });
  }, []);

  const closeTask = useCallback((id: string) => {
    setTasks((current) => {
      const nextTasks = current.map((task) =>
        task.id === id
          ? { ...task, status: 'done' as TaskStatus, updatedAt: new Date().toISOString() }
          : task,
      );
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
      return nextTasks;
    });
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((current) => {
      const nextTasks = current.filter((task) => task.id !== id);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
      return nextTasks;
    });
    setSelectedTaskId((current) => (current === id ? null : current));
  }, []);

  const selectTask = useCallback((id: string | null) => {
    setSelectedTaskId(id);
  }, []);

  const getTaskById = useCallback((id: string) => {
    return tasks.find((task) => task.id === id);
  }, [tasks]);

  const value = useMemo(
    () => ({
      tasks,
      selectedTaskId,
      addTask,
      updateTask,
      closeTask,
      deleteTask,
      selectTask,
      getTaskById,
    }),
    [tasks, selectedTaskId, addTask, updateTask, closeTask, deleteTask, selectTask, getTaskById],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};