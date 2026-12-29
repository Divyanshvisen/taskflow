import { useState } from "react";
import type { KeyboardEvent } from "react";
import type { Task } from "../types/Task";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TaskCard({ task, onToggle, onDelete, onEdit }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function saveEdit() {
    const cleaned = draft.trim();
    if (cleaned) {
      onEdit(task.id, cleaned);
    } else {
      setDraft(task.title);
    }
    setIsEditing(false);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") {
      setDraft(task.title);
      setIsEditing(false);
    }
  }

  return (
    <li className="task-card">
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${task.done ? "active" : "done"}`}
      />

      {isEditing ? (
        <input
          type="text"
          className="edit-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={handleKeyDown}
          autoFocus
          aria-label="Edit task title"
        />
      ) : (
        <span
          className={task.done ? "task-title done" : "task-title"}
          onDoubleClick={() => setIsEditing(true)}
        >
          {task.title}
        </span>
      )}

      <div className="task-actions">
        {isEditing ? (
          <button
            type="button"
            className="action-btn save-btn"
            onMouseDown={(e) => e.preventDefault()}
            onClick={saveEdit}
          >
            Save
          </button>
        ) : (
          <button
            type="button"
            className="action-btn"
            onClick={() => {
              setDraft(task.title);
              setIsEditing(true);
            }}
          >
            Edit
          </button>
        )}

        <button
          type="button"
          className="action-btn delete-btn"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete "${task.title}"`}
        >
          ×
        </button>
      </div>
    </li>
  );
}
