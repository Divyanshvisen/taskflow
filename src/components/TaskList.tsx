import type { Filter, Task } from "../types/Task";
import { TaskCard } from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  filter: Filter;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TaskList({
  tasks,
  filter,
  onToggle,
  onDelete,
  onEdit,
}: TaskListProps) {
  if (tasks.length === 0) {
    const message =
      filter === "active"
        ? "No active tasks left."
        : filter === "done"
          ? "No completed tasks yet."
          : "No tasks yet. Add one above to get started.";

    return <p className="empty-state">{message}</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
