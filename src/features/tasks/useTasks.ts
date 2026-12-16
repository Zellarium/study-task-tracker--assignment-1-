import { useEffect, useState } from "react";
import type { Task, TaskStatus } from "./task";
import { tasksApi } from "./tasksApi";

type TasksState =
  | { status: "loading" }
  | { status: "ready"; tasks: Task[] }
  | { status: "error"; message: string };

export function useTasks() {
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

  return { state, retry, saving, saveError, changeTaskStatus };
}
