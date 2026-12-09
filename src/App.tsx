import { Header } from "./app/layout/Header";
import { TasksPage } from "./features/tasks";
import styles from "./App.module.css";

export default function App() {
  return (
    <>
      <Header />

      <main id="tasks" className={styles.shell}>
        <TasksPage />
      </main>
    </>
  );
}
