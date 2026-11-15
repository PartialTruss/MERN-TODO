import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  archiveTodo,
  completeTodo,
  createTodo,
  deleteTodo,
  fetchTodos,
  starTodo,
  updateTodo,
} from "../api/todos";
import { getErrorMessage } from "../api/client";
import type {
  CreateTodoPayload,
  Todo,
  TodoStatus,
  UpdateTodoPayload,
} from "../types/todo";

export const todoKeys = {
  all: ["todos"] as const,
  list: (status: TodoStatus) => ["todos", status] as const,
};

export function useTodos(status: TodoStatus = "active") {
  return useQuery({
    queryKey: todoKeys.list(status),
    queryFn: () => fetchTodos(status),
  });
}

function patchLists(
  queryClient: ReturnType<typeof useQueryClient>,
  updater: (todos: Todo[]) => Todo[]
) {
  const caches = queryClient.getQueriesData<Todo[]>({ queryKey: todoKeys.all });
  caches.forEach(([key, data]) => {
    if (data) {
      queryClient.setQueryData(key, updater(data));
    }
  });
}

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTodoPayload) => createTodo(payload),
    onMutate: async (payload) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.all });
      const previous = queryClient.getQueriesData<Todo[]>({
        queryKey: todoKeys.all,
      });

      const optimistic: Todo = {
        _id: `temp-${Date.now()}`,
        userId: "",
        title: payload.title,
        completed: false,
        starred: !!payload.starred,
        archived: false,
        dueDate: payload.dueDate ?? null,
        dueTime: payload.dueTime ?? null,
        description: payload.description ?? null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      queryClient.setQueryData<Todo[]>(todoKeys.list("active"), (old = []) => [
        optimistic,
        ...old,
      ]);

      return { previous };
    },
    onError: (error, _vars, context) => {
      context?.previous.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
      toast.error(getErrorMessage(error, "Failed to add task"));
    },
    onSuccess: (created) => {
      queryClient.setQueryData<Todo[]>(todoKeys.list("active"), (old = []) =>
        old.map((t) => (t._id.startsWith("temp-") ? created : t))
      );
      toast.success("Task added");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
    },
  });
}

export function useCompleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, completed }: { id: string; completed: boolean }) =>
      completeTodo(id, completed),
    onMutate: async ({ id, completed }) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.all });
      const previous = queryClient.getQueriesData<Todo[]>({
        queryKey: todoKeys.all,
      });
      patchLists(queryClient, (todos) =>
        todos.map((t) => (t._id === id ? { ...t, completed } : t))
      );
      return { previous };
    },
    onError: (error, _vars, context) => {
      context?.previous.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
      toast.error(getErrorMessage(error, "Failed to update task"));
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
    },
  });
}

export function useStarTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, starred }: { id: string; starred: boolean }) =>
      starTodo(id, starred),
    onMutate: async ({ id, starred }) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.all });
      const previous = queryClient.getQueriesData<Todo[]>({
        queryKey: todoKeys.all,
      });
      patchLists(queryClient, (todos) =>
        todos.map((t) => (t._id === id ? { ...t, starred } : t))
      );
      return { previous };
    },
    onError: (error, _vars, context) => {
      context?.previous.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
      toast.error(getErrorMessage(error, "Failed to update task"));
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
    },
  });
}

export function useArchiveTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, archived }: { id: string; archived: boolean }) =>
      archiveTodo(id, archived),
    onMutate: async ({ id }) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.all });
      const previous = queryClient.getQueriesData<Todo[]>({
        queryKey: todoKeys.all,
      });
      // Remove from whichever list is currently cached; refetch reconciles
      patchLists(queryClient, (todos) => todos.filter((t) => t._id !== id));
      return { previous };
    },
    onError: (error, _vars, context) => {
      context?.previous.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
      toast.error(getErrorMessage(error, "Failed to archive task"));
    },
    onSuccess: (_data, variables) =>
      toast.success(variables.archived ? "Task archived" : "Task restored"),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
    },
  });
}

export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateTodoPayload;
    }) => updateTodo(id, payload),
    onMutate: async ({ id, payload }) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.all });
      const previous = queryClient.getQueriesData<Todo[]>({
        queryKey: todoKeys.all,
      });
      patchLists(queryClient, (todos) =>
        todos.map((t) => (t._id === id ? { ...t, ...payload } : t))
      );
      return { previous };
    },
    onError: (error, _vars, context) => {
      context?.previous.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
      toast.error(getErrorMessage(error, "Failed to update task"));
    },
    onSuccess: () => toast.success("Task updated"),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
    },
  });
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteTodo(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.all });
      const previous = queryClient.getQueriesData<Todo[]>({
        queryKey: todoKeys.all,
      });
      patchLists(queryClient, (todos) => todos.filter((t) => t._id !== id));
      return { previous };
    },
    onError: (error, _vars, context) => {
      context?.previous.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
      toast.error(getErrorMessage(error, "Failed to delete task"));
    },
    onSuccess: () => toast.success("Task deleted"),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
    },
  });
}
