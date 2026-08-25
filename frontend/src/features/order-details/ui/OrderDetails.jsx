import { useEffect, useState } from "react";
import { orderApi } from "@/entities/order/api/orderApi";
import { ORDER_FIELD_LABELS } from "@/entities/order/lib/fields";
import { formatDate } from "@/shared/lib/formatDate";
import { formatWeight } from "@/shared/lib/formatWeight";
import { ApiError } from "@/shared/api/http";
import styles from "./OrderDetails.module.css";

export function OrderDetails({ orderId }) {
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setOrder(null);
    setError(null);

    orderApi
      .getById(orderId)
      .then((data) => {
        if (!cancelled) setOrder(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : "Не удалось загрузить заказ");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [orderId]);

  if (error) return <p className={styles.error}>{error}</p>;
  if (!order) return <p className={styles.hint}>Загрузка…</p>;

  const rows = [
    [ORDER_FIELD_LABELS.senderCity, order.senderCity],
    [ORDER_FIELD_LABELS.senderAddress, order.senderAddress],
    [ORDER_FIELD_LABELS.receiverCity, order.receiverCity],
    [ORDER_FIELD_LABELS.receiverAddress, order.receiverAddress],
    [ORDER_FIELD_LABELS.weight, formatWeight(order.weight)],
    [ORDER_FIELD_LABELS.dateToTake, formatDate(order.dateToTake)],
  ];

  return (
    <div className={styles.details}>
      <p className={styles.orderNumber}>Номер заказа: {order.id}</p>
      <dl className={styles.list}>
        {rows.map(([label, value]) => (
          <div className={styles.row} key={label}>
            <dt className={styles.term}>{label}</dt>
            <dd className={styles.value}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
