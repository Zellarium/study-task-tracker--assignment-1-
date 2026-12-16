import { useEffect, useRef, useState, type FormEvent } from "react";
import { useAuth } from "./authContext";
import styles from "./AuthDialog.module.css";

export type AuthDialogMode = "login" | "register" | "profile";

const titles = {
  login: "Вход",
  register: "Регистрация",
  profile: "Профиль",
};

const submitLabels = {
  login: "Войти",
  register: "Зарегистрироваться",
  profile: "Сохранить",
};

type Props = {
  mode: AuthDialogMode;
  onClose: () => void;
};

export function AuthDialog({ mode, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { user, login, register, updateName } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const isProfile = mode === "profile";

  useEffect(() => {
    const element = dialog.current;

    if (element && !element.open) {
      element.showModal();
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) {
      return;
    }

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");

    setSubmitting(true);
    setError("");

    try {
      if (mode === "profile") {
        await updateName(name);
      } else if (mode === "register") {
        await register({ name, email, password });
      } else {
        await login({ email, password });
      }

      dialog.current?.close();
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Не удалось отправить форму.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="auth-dialog-title"
      onClose={onClose}
      onCancel={(event) => {
        if (submitting) {
          event.preventDefault();
        }
      }}
    >
      <h2 id="auth-dialog-title">{titles[mode]}</h2>

      <form
        className={styles.form}
        onSubmit={handleSubmit}
        aria-busy={submitting}
      >
        {mode !== "login" && (
          <label>
            Имя
            <input
              name="name"
              autoComplete="name"
              defaultValue={isProfile ? user?.name : ""}
              required
            />
          </label>
        )}

        <label>
          Электронная почта
          <input
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={isProfile ? user?.email : ""}
            readOnly={isProfile}
            required
          />
        </label>

        {!isProfile && (
          <label>
            Пароль
            <input
              name="password"
              type="password"
              autoComplete={
                mode === "register" ? "new-password" : "current-password"
              }
              required
            />
          </label>
        )}

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <div className={styles.actions}>
          <button
            type="button"
            disabled={submitting}
            onClick={() => dialog.current?.close()}
          >
            Отмена
          </button>

          <button type="submit" disabled={submitting}>
            {submitting ? "Отправляем…" : submitLabels[mode]}
          </button>
        </div>
      </form>
    </dialog>
  );
}
