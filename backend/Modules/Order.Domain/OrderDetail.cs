using System.ComponentModel.DataAnnotations.Schema;

namespace Order.Domain;

public class OrderDetail
{
    public Guid OrderDetailId { get; private set; }
    
    public string SenderCity { get; private set; }
    public string SenderAddress { get; private set; }
    
    public string ReceiverCity { get; private set; }
    public string ReceiverAddress { get; private set; }
    
    public decimal Weight { get; private set; }
    
    [Column(TypeName = "timestamp without time zone")]
    public DateTime DateToTake { get; private set; }

    private OrderDetail() {}
    
    private OrderDetail(string senderCity, string senderAddress, string receiverCity, string receiverAddress, decimal weight, DateTime dateToTake, Guid orderDetailId)
    {
        OrderDetailId = orderDetailId;
        SenderCity = senderCity;
        SenderAddress = senderAddress;
        ReceiverCity = receiverCity;
        ReceiverAddress = receiverAddress;
        Weight = weight;
        DateToTake = dateToTake;
    }

    public static OrderDetail CreateOrderDetail(string senderCity, string senderAddress, string receiverCity, string receiverAddress, decimal weight, DateTime dateToTake)
    {
        Guid orderId = Guid.NewGuid();
        
        if (string.IsNullOrWhiteSpace(senderCity))
            throw new ArgumentException("SenderCity is required", nameof(senderCity));

        if (string.IsNullOrWhiteSpace(senderAddress))
            throw new ArgumentException("SenderAddress is required", nameof(senderAddress));

        if (string.IsNullOrWhiteSpace(receiverCity))
            throw new ArgumentException("ReceiverCity is required", nameof(receiverCity));

        if (string.IsNullOrWhiteSpace(receiverAddress))
            throw new ArgumentException("ReceiverAddress is required", nameof(receiverAddress));

        if (weight <= 0)
            throw new ArgumentOutOfRangeException(nameof(weight), "Weight must be greater than 0");

        if (dateToTake.Date < DateTime.Today)
            throw new ArgumentException("DateToTake cannot be earlier than today", nameof(dateToTake));
        
        return new OrderDetail(senderCity, senderAddress, receiverCity, receiverAddress, weight, dateToTake, orderId);
    }
}