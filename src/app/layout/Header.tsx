import { useState } from "react";
import {
  AuthDialog,
  type AuthDialogMode,
} from "../../features/auth/AuthDialog";
import { useAuth } from "../../features/auth/authContext";
import styles from "./Header.module.css";

export function Header() {
  const { user, logout } = useAuth();
  const [dialogMode, setDialogMode] = useState<AuthDialogMode | null>(null);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.brand}>Трекер учебных задач</h1>

        <nav className={styles.navigation} aria-label="Основная навигация">
          {user ? (
            <>
              <a className={styles.link} href="#tasks">
                Задачи
              </a>
              <button type="button" onClick={() => setDialogMode("profile")}>
                Профиль · {user.name}
              </button>
              <button type="button" onClick={logout}>
                Выйти
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={() => setDialogMode("login")}>
                Войти
              </button>
              <button type="button" onClick={() => setDialogMode("register")}>
                Регистрация
              </button>
            </>
          )}
        </nav>
      </div>

      {dialogMode && (
        <AuthDialog
          key={dialogMode}
          mode={dialogMode}
          onClose={() => setDialogMode(null)}
        />
      )}
    </header>
  );
}
