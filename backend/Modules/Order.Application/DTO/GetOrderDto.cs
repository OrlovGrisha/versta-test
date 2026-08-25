namespace Order.Application.DTO;

public class GetOrderDto
{
    public Guid Id { get; set; }
    public string SenderCity { get; set; }
    public string SenderAddress { get; set; }
    
    public string ReceiverCity { get; set; }
    public string ReceiverAddress { get; set; }
    
    public decimal Weight { get; set; }
    public DateTime DateToTake { get; set; }
}