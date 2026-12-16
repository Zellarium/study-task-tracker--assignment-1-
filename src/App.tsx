import { Header } from "./app/layout/Header";
import { AuthProvider } from "./features/auth/AuthProvider";
import { useAuth } from "./features/auth/authContext";
import { TasksPage } from "./features/tasks";
import styles from "./App.module.css";

function TrackerPage() {
  const { user } = useAuth();

  return (
    <>
      <Header />

      <main id="tasks" className={styles.shell}>
        {user ? (
          <TasksPage key={user.id} />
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
