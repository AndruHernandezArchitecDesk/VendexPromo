using Vendex.PromoWeb.Contacts.Domain;

namespace Vendex.PromoWeb.Contacts.Application;

public interface IContactMessageRepository
{
    Task AddAsync(ContactMessage message, CancellationToken cancellationToken);
}
