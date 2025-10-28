import API from "./api";

export interface NewTaskPayload {
    title: string;
    dueDate?: string | null;
    dueTime?: string | null;
    description?: string | null;
}

export type TaskId = string | number;

export const getTasks = (archived: boolean = false) =>
    API.get(`/todos?archived=${archived}`);

export const addTasks = ({ title, dueDate, dueTime, description }: NewTaskPayload) =>
    API.post("/todos", { title, dueDate, dueTime, description });

export const updateTask = (id: TaskId, updatedTask: Record<string, unknown>) =>
    API.put(`/todos/${id}`, updatedTask);

export const updateTaskCompleted = (id: TaskId, completed: boolean) =>
    API.put(`/todos/${id}/completed`, { completed });

export const starredTask = (id: TaskId, starred: boolean) => {
    API.put(`/todos/${id}/starred`, { starred });
};

export const archivedTodo = (id: TaskId, archived: boolean) =>
    API.put(`/todos/${id}/archive`, { archived });

export const deleteTask = (id: TaskId) => API.delete(`/todos/${id}`);
