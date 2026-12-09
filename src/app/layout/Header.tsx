import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.brand}>Трекер учебных задач</h1>

        <nav aria-label="Основная навигация">
          <a className={styles.link} href="#tasks">
            Задачи
          </a>
        </nav>
      </div>
    </header>
  );
}
