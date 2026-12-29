import { AddTaskForm } from "../../components/AddTaskForm";
import { Header } from "../../components/Header";
import { TaskList } from "../../components/TaskList";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import type { Filter, Task } from "../../types/Task";

const FILTER_OPTIONS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "done", label: "Done" },
];

export function TaskBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("taskflow_tasks", []);
  const [filter, setFilter] = useLocalStorage<Filter>("taskflow_filter", "all");

  function addTask(title: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      done: false,
    };
    setTasks((prev) => [...prev, newTask]);
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function editTask(id: string, title: string) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, title } : task))
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  const openCount = tasks.filter((task) => !task.done).length;

  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  return (
    <section className="board-card">
      <Header openCount={openCount} />

      <AddTaskForm onAdd={addTask} />

      <div className="filters" role="tablist" aria-label="Filter tasks">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={filter === option.value}
            className={filter === option.value ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <TaskList
        tasks={visibleTasks}
        filter={filter}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </section>
  );
}
