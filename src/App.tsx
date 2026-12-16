import { Header } from "./app/layout/Header";
import { AuthProvider } from "./features/auth/AuthProvider";
import { useAuth } from "./features/auth/authContext";
import { Dashboard } from "./features/dashboard/Dashboard";
import { TasksPage, useTasks } from "./features/tasks";
import styles from "./App.module.css";

function Workspace() {
  const { state, retry, saving, saveError, createTask, changeTaskStatus } =
    useTasks();

  if (state.status === "loading") {
    return <p role="status">Загружаем задачи…</p>;
  }

  if (state.status === "error") {
    return (
      <>
        <p role="alert">{state.message}</p>
        <button type="button" onClick={retry}>
          Повторить
        </button>
      </>
    );
  }

  return (
    <>
      <Dashboard tasks={state.tasks} />
      <TasksPage
        tasks={state.tasks}
        saving={saving}
        saveError={saveError}
        onCreateTask={createTask}
        onStatusChange={changeTaskStatus}
      />
    </>
  );
}

function TrackerPage() {
  const { user } = useAuth();

  return (
    <>
      <Header />

      <main id="dashboard" className={styles.shell}>
        {user ? (
          <Workspace key={user.id} />
        ) : (
          <p>Войдите или зарегистрируйтесь, чтобы открыть свои задачи.</p>
        )}
      </main>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <TrackerPage />
    </AuthProvider>
  );
}
