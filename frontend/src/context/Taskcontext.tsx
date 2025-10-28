import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  addTasks,
  archivedTodo,
  deleteTask,
  getTasks,
  updateTask,
} from "../api/todo_api";

// Minimal Task type to satisfy common fields
export interface Task {
  _id: string;
  title: string;
  completed?: boolean;
  starred?: boolean;
  archived?: boolean;
  dueDate?: string | null;
  dueTime?: string | null;
  description?: string | null;
  [key: string]: any;
}

interface TaskContextValue {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  addTask: (
    title: string,
    dueDate?: string | null,
    dueTime?: string | null,
    description?: string | null
  ) => Promise<void>;
  updateTaskStatus: (id: string, updatedFields: Partial<Task>) => Promise<void>;
  deleteTaskById: (id: string) => Promise<void>;
  loadTasks: (archived?: boolean) => Promise<void>;
  resetTasks: () => void;
  updateTaskOrder: (newOrder: Task[]) => void;
  updateTaskArchived: (id: string, archived: boolean) => Promise<void>;
  archiveTask: (id: string) => Promise<void>;
  restoreTask: (id: string) => Promise<void>;
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async (archived: boolean = false) => {
    setLoading(true);
    try {
      const response = await getTasks(archived);
      setTasks((response.data as Task[]) || []);
    } catch (err) {
      console.error("Error loading tasks:", err);
      setError("Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (
    title: string,
    dueDate?: string | null,
    dueTime?: string | null,
    description?: string | null
  ) => {
    try {
      const response = await addTasks({ title, dueDate, dueTime, description });
      setTasks((prevTasks) => [...prevTasks, response.data as Task]);
    } catch (err) {
      console.error("Error adding task:", err);
      setError("Failed to add task.");
    }
  };

  const updateTaskStatus = async (id: string, updatedFields: Partial<Task>) => {
    try {
      await updateTask(id, updatedFields);
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === id ? { ...task, ...updatedFields } : task
        )
      );
    } catch (err) {
      console.error("Error updating task:", err);
      setError("Failed to update task.");
    }
  };

  const updateTaskArchived = async (id: string, archived: boolean) => {
    try {
      await archivedTodo(id, archived);
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === id ? { ...task, archived } : task
        )
      );
    } catch (err) {
      console.error("Error updating archive status:", err);
      setError("Failed to update archive status.");
    }
  };

  const updateTaskOrder = (newOrder: Task[]) => {
    setTasks(newOrder);
  };

  const deleteTaskById = async (id: string) => {
    try {
      await deleteTask(id);
      setTasks((prevTasks) => prevTasks.filter((task) => task._id !== id));
    } catch (err) {
      console.error("Error deleting task:", err);
      setError("Failed to delete task.");
    }
  };

  const resetTasks = () => {
    setTasks([]);
  };

  const archiveTask = async (id: string) => {
    try {
      await archivedTodo(id, true);
      await loadTasks();
    } catch (err) {
      console.error("Error archiving task:", err);
      setError("Failed to archive task.");
    }
  };

  const restoreTask = async (id: string) => {
    try {
      await archivedTodo(id, false);
      await loadTasks();
    } catch (err) {
      console.error("Error restoring task:", err);
      setError("Failed to restore task.");
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        error,
        addTask,
        updateTaskStatus,
        deleteTaskById,
        loadTasks,
        resetTasks,
        updateTaskOrder,
        updateTaskArchived,
        archiveTask,
        restoreTask,
        setTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used within a TaskProvider");
  return ctx;
};
