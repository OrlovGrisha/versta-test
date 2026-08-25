import { Outlet, Link } from "react-router-dom";
import styles from "./MainLayout.module.css";

export function MainLayout() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.logo} to="/">
          Приём заказов на доставку
        </Link>
      </header>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
