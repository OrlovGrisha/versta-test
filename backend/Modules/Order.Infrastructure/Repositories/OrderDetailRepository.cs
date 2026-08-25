using Microsoft.EntityFrameworkCore;
using Order.Domain;

namespace Order.Infrastructure.Repositories;

public class OrderDetailRepository : IOrderDetailRepository
{
    private readonly OrderContext _orderContext;
    public OrderDetailRepository(OrderContext orderContext)
    {
        _orderContext = orderContext;
    }

    public async Task CreateOrderDetail(OrderDetail orderDetail)
    {
        await _orderContext.OrderDetails.AddAsync(orderDetail);
    }

    public async Task<OrderDetail?> GetOrderDetail(Guid orderDetailId)
    {
        var result = await _orderContext.OrderDetails
            .Where(o => o.OrderDetailId == orderDetailId)
            .FirstOrDefaultAsync();
        
        return result;
    }

    public async Task<List<OrderDetail>> GetOrderDetails()
    {
        var result = await _orderContext.OrderDetails
            .ToListAsync();

        return result;
    }
}