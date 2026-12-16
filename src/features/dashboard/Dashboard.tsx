import type { CSSProperties } from "react";
import { taskStatusLabels, type Task } from "../tasks/task";
import styles from "./Dashboard.module.css";

const statuses = ["todo", "in_progress", "done"] as const;

export function Dashboard({ tasks }: { tasks: Task[] }) {
  const totals = { todo: 0, in_progress: 0, done: 0 };

  for (const task of tasks) {
    totals[task.status] += 1;
  }

  const total = tasks.length;
  const scale = 100 / (total || 1);
  const percent = Math.round(totals.done * scale);
  const chartStyle = {
    "--todo-end": `${totals.todo * scale}%`,
    "--in-progress-end": `${(total - totals.done) * scale}%`,
  } as CSSProperties;

  return (
    <section className={styles.dashboard} aria-labelledby="dashboard-title">
      <h2 id="dashboard-title">Сводка по задачам</h2>

      <figure
        className={styles.distribution}
        aria-label="Распределение задач по статусам"
      >
        <div
          className={styles.chart}
          style={chartStyle}
          data-empty={total === 0}
        >
          <div
            className={styles.chartCenter}
            role="progressbar"
            aria-label="Выполнено задач"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <strong>{percent}%</strong>
            <span>выполнено</span>
          </div>
        </div>

        <dl className={styles.legend}>
          {statuses.map((status) => (
            <div key={status} data-status={status}>
              <dt className={styles.statusLabel}>{taskStatusLabels[status]}</dt>
              <dd>{totals[status]}</dd>
            </div>
          ))}

          <div className={styles.total}>
            <dt>Всего задач</dt>
            <dd>{total}</dd>
          </div>
        </dl>
      </figure>
    </section>
  );
}
