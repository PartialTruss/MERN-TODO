import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { addTasks, deleteTask, getTasks, updateTask } from "../api/todo_api";
import { Task, TaskContextValue } from "./types";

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
