using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Vendex.PromoWeb.Catalog.Domain;

namespace Vendex.PromoWeb.Catalog.Infrastructure;

public sealed class CatalogFeatureConfiguration : IEntityTypeConfiguration<CatalogFeature>
{
    private static readonly DateTimeOffset SeedTimestamp = new(2026, 12, 26, 0, 0, 0, TimeSpan.Zero);

    public void Configure(EntityTypeBuilder<CatalogFeature> builder)
    {
        builder.ToTable("catalog_features", table =>
        {
            table.HasCheckConstraint(
                "ck_catalog_features_status",
                "status IN ('AVAILABLE', 'IN_DEVELOPMENT', 'PLANNED')");
            table.HasCheckConstraint(
                "ck_catalog_features_sort_order",
                "sort_order >= 0");
            table.HasCheckConstraint(
                "ck_catalog_features_title_length",
                "char_length(title) BETWEEN 1 AND 120");
            table.HasCheckConstraint(
                "ck_catalog_features_description_length",
                "char_length(description) BETWEEN 1 AND 600");
        });

        builder.HasKey(feature => feature.Id);
        builder.Property(feature => feature.Id)
            .HasColumnName("id")
            .ValueGeneratedNever();

        builder.Property(feature => feature.Category)
            .HasColumnName("category")
            .HasColumnType("text")
            .IsRequired();

        builder.Property(feature => feature.Title)
            .HasColumnName("title")
            .HasColumnType("text")
            .IsRequired();

        builder.Property(feature => feature.Description)
            .HasColumnName("description")
            .HasColumnType("text")
            .IsRequired();

        builder.Property(feature => feature.Status)
            .HasColumnName("status")
            .HasColumnType("text")
            .IsRequired();

        builder.Property(feature => feature.SortOrder)
            .HasColumnName("sort_order")
            .IsRequired();

        builder.Property(feature => feature.IsPublished)
            .HasColumnName("is_published")
            .IsRequired();

        builder.Property(feature => feature.CreatedAt)
            .HasColumnName("created_at")
            .IsRequired();

        builder.Property(feature => feature.UpdatedAt)
            .HasColumnName("updated_at")
            .IsRequired();

        builder.HasIndex(feature => new { feature.IsPublished, feature.SortOrder })
            .HasDatabaseName("ix_catalog_features_published_sort_order");

        builder.HasIndex(feature => feature.Category)
            .HasDatabaseName("ix_catalog_features_category");

        builder.HasData(
            Seed("018f0000-0000-7000-8000-000000000001", "billing", "Facturación electrónica SRI",
                "Facturas, notas de crédito y débito, guías de remisión y retenciones firmadas y enviadas al SRI.", 10),
            Seed("018f0000-0000-7000-8000-000000000002", "billing", "Cola de envío con reintentos",
                "PDF provisional y reintentos automáticos cada 2 minutos, 15 minutos o 1 hora, hasta por 24 horas.", 20),
            Seed("018f0000-0000-7000-8000-000000000003", "billing", "Modo contingencia",
                "Sigue emitiendo comprobantes aunque el SRI no esté disponible y reintenta cuando vuelve el servicio.", 30),
            Seed("018f0000-0000-7000-8000-000000000004", "billing", "Proformas y notas de venta",
                "Cotiza antes de cerrar la venta sin salir del ciclo comercial.", 40),
            Seed("018f0000-0000-7000-8000-000000000005", "inventory", "Stock por sucursal",
                "Existencias en tiempo real por sucursal, con descuento automático al vender.", 50),
            Seed("018f0000-0000-7000-8000-000000000006", "inventory", "Ubicaciones y etiquetas",
                "Percheros, secciones y lugares con código legible; etiquetas con código de barras por producto o ubicación.", 60),
            Seed("018f0000-0000-7000-8000-000000000007", "inventory", "Compras y proveedores",
                "Ingreso de facturas de compra que actualiza stock y costos, con rechazo de duplicados.", 70),
            Seed("018f0000-0000-7000-8000-000000000008", "inventory", "Compatibilidad vehículo-repuesto",
                "Catálogo de vehículos, búsqueda por VIN y compatibilidad documentada.", 80),
            Seed("018f0000-0000-7000-8000-000000000009", "ai", "Asistente Vetxi",
                "Consulta stock, precios, márgenes y deudas en lenguaje natural, con datos reales del ERP.", 90),
            Seed("018f0000-0000-7000-8000-000000000010", "ai", "Análisis con IA",
                "Rotación, agotamiento, márgenes y tendencias con períodos configurables de 7 a 365 días.", 100),
            Seed("018f0000-0000-7000-8000-000000000011", "credit", "Cuentas por cobrar y pagar",
                "Saldos por cliente y proveedor, adelantos y vencimientos claros.", 110),
            Seed("018f0000-0000-7000-8000-000000000012", "credit", "Caja diaria",
                "Apertura, movimientos, cierre y arqueo para cuadrar el día.", 120),
            Seed("018f0000-0000-7000-8000-000000000013", "reporting", "Centro de reportes",
                "Ventas, compras, inventario, finanzas, IVA y auditoría, con exportación a Excel y PDF.", 130),
            Seed("018f0000-0000-7000-8000-000000000014", "continuity", "Modo offline y sincronización",
                "Cola local de operaciones y sincronización automática al reconectar.", 140),
            Seed("018f0000-0000-7000-8000-000000000015", "continuity", "Respaldos cifrados",
                "Respaldos AES-256 con copia offsite y verificación de restauración.", 150),
            Seed("018f0000-0000-7000-8000-000000000016", "security", "Roles y permisos",
                "Permisos granulares por módulo y acción, con auditoría de accesos y operaciones.", 160));
    }

    private static object Seed(
        string id,
        string category,
        string title,
        string description,
        int sortOrder) => new
        {
            Id = Guid.Parse(id),
            Category = category,
            Title = title,
            Description = description,
            Status = CatalogFeatureStatus.Available,
            SortOrder = sortOrder,
            IsPublished = true,
            CreatedAt = SeedTimestamp,
            UpdatedAt = SeedTimestamp,
        };
}
