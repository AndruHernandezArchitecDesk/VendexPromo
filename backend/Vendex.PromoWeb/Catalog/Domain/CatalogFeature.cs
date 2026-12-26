namespace Vendex.PromoWeb.Catalog.Domain;

public static class CatalogFeatureStatus
{
    public const string Available = "AVAILABLE";
    public const string InDevelopment = "IN_DEVELOPMENT";
    public const string Planned = "PLANNED";

    public static readonly IReadOnlySet<string> Allowed = new HashSet<string>(StringComparer.Ordinal)
    {
        Available,
        InDevelopment,
        Planned,
    };
}

public sealed class CatalogFeature
{
    public Guid Id { get; private set; }

    public string Category { get; private set; } = string.Empty;

    public string Title { get; private set; } = string.Empty;

    public string Description { get; private set; } = string.Empty;

    public string Status { get; private set; } = CatalogFeatureStatus.Available;

    public int SortOrder { get; private set; }

    public bool IsPublished { get; private set; }

    public DateTimeOffset CreatedAt { get; private set; }

    public DateTimeOffset UpdatedAt { get; private set; }

    private CatalogFeature()
    {
    }
}
