import { Link } from "react-router-dom";
import { OrderTable } from "@/features/order-list/ui/OrderTable";
import styles from "./OrdersListPage.module.css";

export function OrdersListPage() {
  return (
    <section>
      <div className={styles.header}>
        <h1>Заказы</h1>
        <Link className={styles.createLink} to="/orders/new">
          Новый заказ
        </Link>
      </div>
      <OrderTable />
    </section>
  );
}
