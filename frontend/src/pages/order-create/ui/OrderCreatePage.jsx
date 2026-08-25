import { useNavigate } from "react-router-dom";
import { CreateOrderForm } from "@/features/create-order/ui/CreateOrderForm";

export function OrderCreatePage() {
  const navigate = useNavigate();

  return (
    <section>
      <h1>Новый заказ</h1>
      <CreateOrderForm onCreated={() => navigate("/")} />
    </section>
  );
}
