import { TaskList } from "./TaskList";
import type { Task, TaskStatus } from "./task";
import styles from "./TasksPage.module.css";

type Props = {
  tasks: Task[];
  saving: boolean;
  saveError: string;
  onStatusChange: (id: number, status: TaskStatus) => void;
};

export function TasksPage({ tasks, saving, saveError, onStatusChange }: Props) {
  return (
    <section id="tasks" className={styles.panel} aria-labelledby="tasks-title">
      <h2 id="tasks-title" className={styles.heading}>
        Задачи
      </h2>

      {saveError && <p role="alert">{saveError}</p>}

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
