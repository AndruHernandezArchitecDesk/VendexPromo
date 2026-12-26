using Microsoft.EntityFrameworkCore;
using Vendex.PromoWeb.Catalog.Application;
using Vendex.PromoWeb.Catalog.Domain;
using Vendex.PromoWeb.Infrastructure.Persistence;

namespace Vendex.PromoWeb.Catalog.Infrastructure;

public sealed class CatalogFeatureRepository(PromoDbContext dbContext) : ICatalogFeatureRepository
{
    public async Task<IReadOnlyList<CatalogFeature>> GetPublishedAsync(CancellationToken cancellationToken)
    {
        return await dbContext.CatalogFeatures
            .AsNoTracking()
            .Where(feature => feature.IsPublished)
            .OrderBy(feature => feature.SortOrder)
            .ToListAsync(cancellationToken);
    }
}
