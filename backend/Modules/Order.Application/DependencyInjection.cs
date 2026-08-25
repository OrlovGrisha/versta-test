using Microsoft.Extensions.DependencyInjection;
using Order.Application.Services;

namespace Order.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<OrderService>();
        
        return services;
    }
}