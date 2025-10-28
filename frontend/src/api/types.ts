export interface NewTaskPayload {
    title: string;
    dueDate?: string | null;
    dueTime?: string | null;
    description?: string | null;
}