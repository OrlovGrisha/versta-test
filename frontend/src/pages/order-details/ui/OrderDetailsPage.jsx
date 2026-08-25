import { useParams, Link } from "react-router-dom";
import { OrderDetails } from "@/features/order-details/ui/OrderDetails";
import styles from "./OrderDetailsPage.module.css";

export function OrderDetailsPage() {
  const { orderId } = useParams();

  if (!orderId) return null;

  return (
    <section>
      <Link className={styles.back} to="/">
        ← К списку заказов
      </Link>
      <h1>Заказ</h1>
      <OrderDetails orderId={orderId} />
    </section>
  );
}
