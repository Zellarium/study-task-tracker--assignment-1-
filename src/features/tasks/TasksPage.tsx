import { useState } from "react";
import { TaskList } from "./TaskList";
import type { Task, TaskStatus } from "./task";
import styles from "./TasksPage.module.css";

const initialTasks: Task[] = [
  { id: 1, title: "Подготовить план эксперимента", status: "todo" },
  { id: 2, title: "Проверить дубликаты в COde", status: "todo" },
  { id: 3, title: "Построить диаграмму", status: "todo" },
];

export function TasksPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const completedCount = tasks.filter((task) => task.status === "done").length;

  function changeTaskStatus(id: number, status: TaskStatus) {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === id ? { ...task, status } : task)),
    );
  }

  return (
    <section className={styles.panel} aria-labelledby="tasks-title">
      <h2 id="tasks-title" className={styles.heading}>
        Задачи
      </h2>
      <p className={styles.summary}>
        Выполнено {completedCount} из {tasks.length}
      </p>
      <progress
        className={styles.progress}
        aria-label="Прогресс выполнения задач"
        value={completedCount}
        max={tasks.length || 1}
      />
      <TaskList tasks={tasks} onStatusChange={changeTaskStatus} />
    </section>
  );
}
