using Order.Application.Interfaces;

namespace Order.Infrastructure;

public class UnitOfWork : IUnitOfWork
{
    private readonly OrderContext _orderContext;
    public UnitOfWork(OrderContext orderContext)
    {
        _orderContext = orderContext;
    }

    public async Task SaveAsync()
    {
        await _orderContext.SaveChangesAsync();
    }
}