export interface Task {
    _id: string;
    title: string;
    completed?: boolean;
    starred?: boolean;
    dueDate?: string | null;
    dueTime?: string | null;
    description?: string | null;
    [key: string]: any;
}

export interface TaskContextValue {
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
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}
