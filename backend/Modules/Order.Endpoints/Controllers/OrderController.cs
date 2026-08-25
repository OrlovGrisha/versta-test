using Microsoft.AspNetCore.Mvc;
using Order.Application.DTO;
using Order.Application.Services;

namespace Order.Endpoints.Controllers;

[ApiController]
[Route("api")]
public class OrderController : ControllerBase
{
    private readonly OrderService _orderService;
    public OrderController(OrderService orderService)
    {
        _orderService = orderService;
    }

    [HttpPost("orders")]
    public async Task<IActionResult> CreateOrder(CreateOrderDTO orderDto)
    {
        await _orderService.CreateOrder(orderDto);
        return Ok();
    }
    
    [HttpGet("orders/{orderId:guid}")]
    public async Task<IActionResult> Get(Guid orderId)
    {
        var order = await _orderService.GetOrder(orderId);
        return Ok(order);
    }

    [HttpGet("orders")]
    public async Task<IActionResult> GetOrders()
    {
        var orders = await _orderService.GetOrders();
        return Ok(orders);
    }
}