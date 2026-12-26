using Vendex.PromoWeb.Contacts.Application;
using Vendex.PromoWeb.Contacts.Domain;
using Vendex.PromoWeb.Infrastructure.Persistence;

namespace Vendex.PromoWeb.Contacts.Infrastructure;

public sealed class ContactMessageRepository(PromoDbContext dbContext) : IContactMessageRepository
{
    public async Task AddAsync(ContactMessage message, CancellationToken cancellationToken)
    {
        await dbContext.ContactMessages.AddAsync(message, cancellationToken);
        await dbContext.SaveChangesAsync(cancellationToken);
    }
}
