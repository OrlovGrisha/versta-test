namespace Order.Application.Interfaces;

public interface IUnitOfWork
{
    Task SaveAsync();
}