using Microsoft.EntityFrameworkCore;
using Order.Domain;

namespace Order.Infrastructure;

public class OrderContext : DbContext
{
    public DbSet<OrderDetail> OrderDetails { get; set; } = null!;
    
    public OrderContext(DbContextOptions<OrderContext> options) : base(options)
    {
        
    }
}