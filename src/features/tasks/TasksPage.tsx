import { useEffect, useState } from "react";
import { TaskList } from "./TaskList";
import type { Task, TaskStatus } from "./task";
import { tasksApi } from "./tasksApi";
import styles from "./TasksPage.module.css";

type TasksState =
  | { status: "loading" }
  | { status: "ready"; tasks: Task[] }
  | { status: "error"; message: string };

export function TasksPage() {
  const [state, setState] = useState<TasksState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    let active = true;

    tasksApi
      .getMyTasks()
      .then((tasks) => {
        if (active) {
          setState({ status: "ready", tasks });
        }
      })
      .catch((cause: unknown) => {
        if (active) {
          const message =
            cause instanceof Error
              ? cause.message
              : "Не удалось загрузить задачи.";
          setState({ status: "error", message });
        }
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  function retry() {
    setState({ status: "loading" });
    setAttempt((current) => current + 1);
  }

  async function changeTaskStatus(id: number, status: TaskStatus) {
    setSaving(true);
    setSaveError("");

    try {
      const updatedTask = await tasksApi.updateMyTaskStatus(id, status);

      setState((current) => {
        if (current.status !== "ready") {
          return current;
        }

        return {
          status: "ready",
          tasks: current.tasks.map((task) =>
            task.id === id ? updatedTask : task,
          ),
        };
      });
    } catch (cause) {
      setSaveError(
        cause instanceof Error ? cause.message : "Не удалось сохранить статус.",
      );
    } finally {
      setSaving(false);
    }
  }

  const tasks = state.status === "ready" ? state.tasks : [];
  const completed = tasks.filter((task) => task.status === "done").length;

  return (
    <section className={styles.panel} aria-labelledby="tasks-title">
      <h2 id="tasks-title" className={styles.heading}>
        Задачи
      </h2>

      {state.status === "loading" && <p role="status">Загружаем задачи…</p>}

      {state.status === "error" && (
        <>
          <p role="alert">{state.message}</p>
          <button type="button" onClick={retry}>
            Повторить
          </button>
        </>
      )}

      {state.status === "ready" && (
        <>
          <p className={styles.summary}>
            Выполнено {completed} из {tasks.length}
          </p>
          <progress
            className={styles.progress}
            aria-label="Прогресс выполнения задач"
            value={completed}
            max={tasks.length || 1}
          />
          {saveError && <p role="alert">{saveError}</p>}
          <TaskList
            tasks={tasks}
            onStatusChange={changeTaskStatus}
            disabled={saving}
          />
        </>
      )}
    </section>
  );
}
