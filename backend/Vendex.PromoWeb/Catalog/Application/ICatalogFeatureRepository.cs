using Vendex.PromoWeb.Catalog.Domain;

namespace Vendex.PromoWeb.Catalog.Application;

public interface ICatalogFeatureRepository
{
    Task<IReadOnlyList<CatalogFeature>> GetPublishedAsync(CancellationToken cancellationToken);
}
