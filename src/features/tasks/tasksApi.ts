import { waitForMockApi } from "../../shared/api/waitForMockApi";
import { authApi } from "../auth/authApi";
import type { Task, TaskStatus } from "./task";

const initialTasks: Task[] = [
  { id: 1, title: "Подготовить план эксперимента", status: "todo" },
  { id: 2, title: "Проверить дубликаты в COde", status: "todo" },
  { id: 3, title: "Построить диаграмму", status: "todo" },
];

const tasksByUser = new Map<number, Task[]>();

function currentUserId() {
  const user = authApi.getCurrentUser();

  if (!user) {
    throw new Error("Войдите, чтобы работать со своими задачами.");
  }

  return user.id;
}

export const tasksApi = {
  async getMyTasks() {
    const userId = currentUserId();
    await waitForMockApi();

    const existingTasks = tasksByUser.get(userId);

    if (existingTasks) {
      return existingTasks;
    }

    const personalTasks = initialTasks.map((task) => ({ ...task }));
    tasksByUser.set(userId, personalTasks);
    return personalTasks;
  },

  async updateMyTaskStatus(id: number, status: TaskStatus) {
    const userId = currentUserId();
    await waitForMockApi();

    const tasks = tasksByUser.get(userId);
    const task = tasks?.find((item) => item.id === id);

    if (!tasks || !task) {
      throw new Error("Задача не найдена.");
    }

    const updatedTask = { ...task, status };
    tasksByUser.set(
      userId,
      tasks.map((item) => (item.id === id ? updatedTask : item)),
    );
    return updatedTask;
  },
};
