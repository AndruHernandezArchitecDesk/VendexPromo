using Microsoft.EntityFrameworkCore;
using Vendex.PromoWeb.Catalog.Domain;
using Vendex.PromoWeb.Contacts.Domain;

namespace Vendex.PromoWeb.Infrastructure.Persistence;

public sealed class PromoDbContext(DbContextOptions<PromoDbContext> options) : DbContext(options)
{
    public DbSet<ContactMessage> ContactMessages => Set<ContactMessage>();

    public DbSet<CatalogFeature> CatalogFeatures => Set<CatalogFeature>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(PromoDbContext).Assembly);
    }
}
