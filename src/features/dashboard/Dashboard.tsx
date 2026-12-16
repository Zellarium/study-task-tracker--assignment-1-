import { taskStatusLabels, type Task } from "../tasks/task";
import styles from "./Dashboard.module.css";

export function Dashboard({ tasks }: { tasks: Task[] }) {
  const totals = { todo: 0, in_progress: 0, done: 0 };

  for (const task of tasks) {
    totals[task.status] += 1;
  }

  const percent = tasks.length
    ? Math.round((totals.done / tasks.length) * 100)
    : 0;
  const metrics = [
    { label: "Всего", value: tasks.length },
    { label: taskStatusLabels.todo, value: totals.todo },
    { label: taskStatusLabels.in_progress, value: totals.in_progress },
    { label: taskStatusLabels.done, value: totals.done },
  ];

  return (
    <section className={styles.dashboard} aria-labelledby="dashboard-title">
      <h2 id="dashboard-title">Сводка по задачам</h2>

      <dl className={styles.metrics}>
        {metrics.map(({ label, value }) => (
          <div className={styles.card} key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.completion}>
        <label htmlFor="task-completion">Выполнено</label>
        <strong>{percent}%</strong>
        <progress id="task-completion" value={percent} max={100} />
      </div>
    </section>
  );
}
