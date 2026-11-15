import type { Todo } from "../../types/todo";
import TaskItem from "./TaskItem";

interface TaskListProps {
  todos: Todo[];
  archivedView?: boolean;
}

export default function TaskList({ todos, archivedView }: TaskListProps) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {todos.map((todo) => (
        <TaskItem key={todo._id} todo={todo} archivedView={archivedView} />
      ))}
    </ul>
  );
}
