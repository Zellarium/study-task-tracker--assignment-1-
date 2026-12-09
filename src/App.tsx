import { TasksPage } from "./features/tasks";
import styles from "./App.module.css";

export default function App() {
  return (
    <main className={styles.shell}>
      <h1 className={styles.title}>Трекер учебных задач</h1>
      <TasksPage />
    </main>
  );
}
