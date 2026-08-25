import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { orderApi } from "@/entities/order/api/orderApi";
import { formatDate } from "@/shared/lib/formatDate";
import { formatWeight } from "@/shared/lib/formatWeight";
import { ApiError } from "@/shared/api/http";
import styles from "./OrderTable.module.css";

export function OrderTable() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;

    orderApi
      .getAll()
      .then((data) => {
        if (!cancelled) setOrders(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : "Не удалось загрузить список заказов");
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (error) return <p className={styles.error}>{error}</p>;
  if (!orders) return <p className={styles.hint}>Загрузка…</p>;
  if (orders.length === 0) return <p className={styles.hint}>Заказов пока нет</p>;

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Номер заказа</th>
          <th>Отправитель</th>
          <th>Получатель</th>
          <th>Вес</th>
          <th>Дата забора</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id} className={styles.row} onClick={() => navigate(`/orders/${order.id}`)}>
            <td className={styles.orderNumber}>{order.id}</td>
            <td>
              {order.senderCity}, {order.senderAddress}
            </td>
            <td>
              {order.receiverCity}, {order.receiverAddress}
            </td>
            <td>{formatWeight(order.weight)}</td>
            <td>{formatDate(order.dateToTake)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
