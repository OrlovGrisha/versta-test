using Host.ExceptionHandling;
using Microsoft.EntityFrameworkCore;
using Order.Application;
using Order.Infrastructure;
using Scalar.AspNetCore;

class Program
{
    static async Task Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);

        builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
        builder.Services.AddProblemDetails();

        builder.Services.AddCors(options =>
        {
            options.AddDefaultPolicy(policy =>
            {
                policy.AllowAnyHeader();
                policy.AllowAnyMethod();
                policy.AllowAnyOrigin();
            });
        });
        
        builder.Services.AddControllers();
        
        builder.Services.AddOpenApi();

        builder.Services.AddApplication();
        builder.Services.AddInfrastructure(builder.Configuration.GetConnectionString("DefaultConnection")!);
        
        var app = builder.Build();

        using (var scope = app.Services.CreateScope())
        {
            var db = scope.ServiceProvider.GetRequiredService<OrderContext>();
            await db.Database.MigrateAsync();
        }

        app.UseExceptionHandler();
        
        if (app.Environment.IsDevelopment())
        {
            app.MapOpenApi();
            app.MapScalarApiReference();
        }

        app.UseCors();
        
        app.MapControllers();
        
        await app.RunAsync();
    }
}