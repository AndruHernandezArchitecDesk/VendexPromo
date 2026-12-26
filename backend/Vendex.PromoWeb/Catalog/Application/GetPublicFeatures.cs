namespace Vendex.PromoWeb.Catalog.Application;

public sealed class GetPublicFeatures(ICatalogFeatureRepository repository)
{
    public async Task<IReadOnlyList<PublicFeatureDto>> HandleAsync(CancellationToken cancellationToken)
    {
        var features = await repository.GetPublishedAsync(cancellationToken);
        return features.Select(PublicFeatureDto.FromEntity).ToList();
    }
}
