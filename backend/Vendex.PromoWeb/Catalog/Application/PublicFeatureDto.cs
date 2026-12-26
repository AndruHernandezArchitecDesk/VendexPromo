using Vendex.PromoWeb.Catalog.Domain;

namespace Vendex.PromoWeb.Catalog.Application;

public sealed record PublicFeatureDto(
    Guid Id,
    string Category,
    string Title,
    string Description,
    string Status,
    int SortOrder)
{
    public static PublicFeatureDto FromEntity(CatalogFeature feature) => new(
        feature.Id,
        feature.Category,
        feature.Title,
        feature.Description,
        feature.Status,
        feature.SortOrder);
}
