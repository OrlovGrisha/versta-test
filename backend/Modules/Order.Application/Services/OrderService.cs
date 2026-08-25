using Order.Application.DTO;
using Order.Application.Interfaces;
using Order.Domain;

namespace Order.Application.Services;

public class OrderService
{
    private readonly IOrderDetailRepository _orderDetailRepository;
    private readonly IUnitOfWork _unitOfWork;
    public OrderService(IOrderDetailRepository orderDetailRepository,  IUnitOfWork unitOfWork)
    {
        _orderDetailRepository = orderDetailRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task CreateOrder(CreateOrderDTO orderDto)
    {
        var orderDetail = OrderDetail.CreateOrderDetail(orderDto.SenderCity, orderDto.SenderAddress, orderDto.ReceiverCity, orderDto.ReceiverAddress, orderDto.Weight, orderDto.DateToTake);

        await _orderDetailRepository.CreateOrderDetail(orderDetail);
        await _unitOfWork.SaveAsync();
    }

    public async Task<GetOrderDto> GetOrder(Guid orderId)
    {
        var order = await _orderDetailRepository.GetOrderDetail(orderId);
        if (order == null) throw new OrderNotFoundException(orderId);
        
        GetOrderDto orderDto = new GetOrderDto()
        {
            Id = order.OrderDetailId,
            ReceiverAddress = order.ReceiverAddress,
            ReceiverCity = order.ReceiverCity,
            SenderAddress = order.SenderAddress,
            SenderCity = order.SenderCity,
            Weight = order.Weight,
            DateToTake = order.DateToTake
        };

        return orderDto;
    }

    public async Task<List<GetOrderDto>> GetOrders()
    {
        var orders = await _orderDetailRepository.GetOrderDetails();

        List<GetOrderDto> ordersDto = new List<GetOrderDto>();
        
        foreach (var order in orders)
        {
            GetOrderDto orderDto = new GetOrderDto()
            {
                Id = order.OrderDetailId,
                ReceiverAddress = order.ReceiverAddress,
                ReceiverCity = order.ReceiverCity,
                SenderAddress = order.SenderAddress,
                SenderCity = order.SenderCity,
                Weight = order.Weight,
                DateToTake = order.DateToTake
            };
            
            ordersDto.Add(orderDto);
        }
        
        return ordersDto;
    }
}