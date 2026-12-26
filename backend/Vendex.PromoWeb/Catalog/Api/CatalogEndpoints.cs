using Vendex.PromoWeb.Catalog.Application;

namespace Vendex.PromoWeb.Catalog.Api;

public static class CatalogEndpoints
{
    public static IEndpointRouteBuilder MapCatalogEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/public").WithTags("Public Catalog");

        group.MapGet("/product", () => Results.Ok(PublicProduct.Overview))
            .WithName("GetPublicProduct")
            .Produces<PublicProductOverview>();

        group.MapGet("/features", async (
                GetPublicFeatures useCase,
                CancellationToken cancellationToken) =>
            {
                var features = await useCase.HandleAsync(cancellationToken);
                return Results.Ok(features);
            })
            .WithName("GetPublicFeatures")
            .Produces<IReadOnlyList<PublicFeatureDto>>();

        return app;
    }
}
