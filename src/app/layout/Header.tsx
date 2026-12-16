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

        <div
          className={styles.accountActions}
          role="group"
          aria-label="Действия с аккаунтом"
        >
          {user ? (
            <>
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
        </div>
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
