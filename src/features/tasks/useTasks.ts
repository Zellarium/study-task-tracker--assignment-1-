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

  async function saveTask(request: () => Promise<Task>) {
    setSaving(true);
    setSaveError("");

    try {
      const savedTask = await request();

      setState((current) => {
        if (current.status !== "ready") {
          return current;
        }

        const exists = current.tasks.some((task) => task.id === savedTask.id);
        const tasks = exists
          ? current.tasks.map((task) =>
              task.id === savedTask.id ? savedTask : task,
            )
          : [...current.tasks, savedTask];

        return { status: "ready", tasks };
      });

      return true;
    } catch (cause) {
      setSaveError(
        cause instanceof Error ? cause.message : "Не удалось сохранить задачу.",
      );
      return false;
    } finally {
      setSaving(false);
    }
  }

  function createTask(title: string) {
    return saveTask(() => tasksApi.createMyTask(title));
  }

  function changeTaskStatus(id: number, status: TaskStatus) {
    void saveTask(() => tasksApi.updateMyTaskStatus(id, status));
  }

  return { state, retry, saving, saveError, createTask, changeTaskStatus };
}
