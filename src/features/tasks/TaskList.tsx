import { taskStatusLabels, type Task, type TaskStatus } from "./task";
import styles from "./TaskList.module.css";

type TaskListProps = {
  tasks: Task[];
  disabled?: boolean;
  onStatusChange: (id: number, status: TaskStatus) => void;
};

export function TaskList({
  tasks,
  disabled = false,
  onStatusChange,
}: TaskListProps) {
  return (
    <ul className={styles.list}>
      {tasks.map((task) => {
        const isDone = task.status === "done";

        return (
          <li key={task.id} className={styles.card}>
            <div className={styles.details}>
              <strong>{task.title}</strong>
              <span className={styles.badge} data-status={task.status}>
                {taskStatusLabels[task.status]}
              </span>
            </div>

            <div className={styles.actions}>
              {task.status === "todo" && (
                <button
                  type="button"
                  className={styles.action}
                  disabled={disabled}
                  onClick={() => onStatusChange(task.id, "in_progress")}
                >
                  Взять в работу
                </button>
              )}

              <button
                type="button"
                className={styles.action}
                disabled={disabled}
                onClick={() =>
                  onStatusChange(task.id, isDone ? "todo" : "done")
                }
              >
                {isDone ? "Вернуть к выполнению" : "Завершить"}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
