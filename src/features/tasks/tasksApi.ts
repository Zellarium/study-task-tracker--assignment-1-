import { waitForMockApi } from "../../shared/api/waitForMockApi";
import { authApi, demoAccountIds } from "../auth/authApi";
import type { Task, TaskStatus } from "./task";

const tasksByUser = new Map<number, Task[]>([
  [
    demoAccountIds.development,
    [
      { id: 101, title: "Настроить сборку Vite", status: "done" },
      { id: 102, title: "Подключить форму регистрации", status: "done" },
      { id: 103, title: "Проверить выход из профиля", status: "done" },
      {
        id: 104,
        title: "Описать границы модулей приложения",
        status: "in_progress",
      },
      {
        id: 105,
        title: "Проверить адаптивность списка задач",
        status: "in_progress",
      },
      { id: 106, title: "Подготовить схему архитектуры SPA", status: "todo" },
      { id: 107, title: "Обновить инструкцию по запуску", status: "todo" },
      { id: 108, title: "Записать демонстрацию трекера", status: "todo" },
    ],
  ],
  [
    demoAccountIds.research,
    [
      {
        id: 201,
        title: "Собрать список статей по диагностике",
        status: "done",
      },
      { id: 202, title: "Сверить поля в таблице визитов", status: "done" },
      { id: 203, title: "Посчитать снимки по типам", status: "done" },
      { id: 204, title: "Подготовить план эксперимента", status: "done" },
      {
        id: 205,
        title: "Проверить дубликаты снимков в COde",
        status: "in_progress",
      },
      {
        id: 206,
        title: "Сравнить полноту двух наборов данных",
        status: "todo",
      },
      { id: 207, title: "Описать ограничения выборки", status: "todo" },
    ],
  ],
  [
    demoAccountIds.coursework,
    [
      { id: 301, title: "Выбрать тему учебного проекта", status: "done" },
      {
        id: 302,
        title: "Подготовить текст для постера",
        status: "in_progress",
      },
      {
        id: 303,
        title: "Собрать примеры для практического занятия",
        status: "in_progress",
      },
      { id: 304, title: "Составить вопросы для обсуждения", status: "todo" },
      { id: 305, title: "Оформить список источников", status: "todo" },
      { id: 306, title: "Отрепетировать выступление", status: "todo" },
    ],
  ],
]);

let nextTaskId =
  Math.max(
    0,
    ...Array.from(tasksByUser.values())
      .flat()
      .map((task) => task.id),
  ) + 1;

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

    return tasksByUser.get(userId) ?? [];
  },

  async createMyTask(title: string) {
    const userId = currentUserId();
    const name = title.trim();

    if (!name) {
      throw new Error("Введите название задачи.");
    }

    await waitForMockApi();

    const task: Task = { id: nextTaskId, title: name, status: "todo" };
    nextTaskId += 1;

    const tasks = tasksByUser.get(userId) ?? [];
    tasksByUser.set(userId, [...tasks, task]);

    return task;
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
