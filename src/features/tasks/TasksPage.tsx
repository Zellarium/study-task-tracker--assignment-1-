import { useState, type FormEvent } from "react";
import { TaskList } from "./TaskList";
import type { Task, TaskStatus } from "./task";
import styles from "./TasksPage.module.css";

type Props = {
  tasks: Task[];
  saving: boolean;
  saveError: string;
  onCreateTask: (title: string) => Promise<boolean>;
  onStatusChange: (id: number, status: TaskStatus) => void;
};

export function TasksPage({
  tasks,
  saving,
  saveError,
  onCreateTask,
  onStatusChange,
}: Props) {
  const [formOpen, setFormOpen] = useState(false);
  const [title, setTitle] = useState("");

  function closeForm() {
    setFormOpen(false);
    setTitle("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (saving || !title.trim()) {
      return;
    }

    if (await onCreateTask(title)) {
      closeForm();
    }
  }

  return (
    <section id="tasks" className={styles.panel} aria-labelledby="tasks-title">
      <div className={styles.header}>
        <h2 id="tasks-title" className={styles.heading}>
          Задачи
        </h2>
        <button
          type="button"
          className={styles.primaryButton}
          onClick={() => setFormOpen(true)}
          disabled={formOpen || saving}
          aria-expanded={formOpen}
        >
          Добавить
        </button>
      </div>

      {saveError && <p role="alert">{saveError}</p>}

      {formOpen && (
        <form
          className={styles.form}
          onSubmit={handleSubmit}
          aria-busy={saving}
        >
          <label htmlFor="task-title">Название задачи</label>
          <input
            id="task-title"
            value={title}
            onChange={(event) => setTitle(event.currentTarget.value)}
            disabled={saving}
            autoFocus
            required
          />
          <div className={styles.formActions}>
            <button
              type="submit"
              className={styles.primaryButton}
              disabled={saving || !title.trim()}
            >
              {saving ? "Сохраняем…" : "Создать"}
            </button>
            <button type="button" onClick={closeForm} disabled={saving}>
              Отмена
            </button>
          </div>
        </form>
      )}

      {tasks.length ? (
        <TaskList
          tasks={tasks}
          onStatusChange={onStatusChange}
          disabled={saving}
        />
      ) : (
        <p>У вас пока нет задач.</p>
      )}
    </section>
  );
}
