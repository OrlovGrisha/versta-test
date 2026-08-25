namespace Order.Domain;

public interface IOrderDetailRepository
{
    Task CreateOrderDetail(OrderDetail orderDetail);
    Task<OrderDetail?> GetOrderDetail(Guid orderDetailId);
    Task<List<OrderDetail>> GetOrderDetails();
}