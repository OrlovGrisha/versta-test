import { Routes, Route } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { OrdersListPage } from "@/pages/orders-list/ui/OrdersListPage";
import { OrderCreatePage } from "@/pages/order-create/ui/OrderCreatePage";
import { OrderDetailsPage } from "@/pages/order-details/ui/OrderDetailsPage";

export function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<OrdersListPage />} />
        <Route path="orders/new" element={<OrderCreatePage />} />
        <Route path="orders/:orderId" element={<OrderDetailsPage />} />
      </Route>
    </Routes>
  );
}
