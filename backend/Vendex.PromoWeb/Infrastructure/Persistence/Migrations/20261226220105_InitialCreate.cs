using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Vendex.PromoWeb.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "catalog_features",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    category = table.Column<string>(type: "text", nullable: false),
                    title = table.Column<string>(type: "text", nullable: false),
                    description = table.Column<string>(type: "text", nullable: false),
                    status = table.Column<string>(type: "text", nullable: false),
                    sort_order = table.Column<int>(type: "integer", nullable: false),
                    is_published = table.Column<bool>(type: "boolean", nullable: false),
                    created_at = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_catalog_features", x => x.id);
                    table.CheckConstraint("ck_catalog_features_description_length", "char_length(description) BETWEEN 1 AND 600");
                    table.CheckConstraint("ck_catalog_features_sort_order", "sort_order >= 0");
                    table.CheckConstraint("ck_catalog_features_status", "status IN ('AVAILABLE', 'IN_DEVELOPMENT', 'PLANNED')");
                    table.CheckConstraint("ck_catalog_features_title_length", "char_length(title) BETWEEN 1 AND 120");
                });

            migrationBuilder.CreateTable(
                name: "contact_messages",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    full_name = table.Column<string>(type: "text", nullable: false),
                    company_name = table.Column<string>(type: "text", nullable: false),
                    email = table.Column<string>(type: "text", nullable: false),
                    phone = table.Column<string>(type: "text", nullable: true),
                    interest = table.Column<string>(type: "text", nullable: false),
                    message = table.Column<string>(type: "text", nullable: false),
                    status = table.Column<string>(type: "text", nullable: false),
                    created_at = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_contact_messages", x => x.id);
                    table.CheckConstraint("ck_contact_messages_company_name_length", "char_length(company_name) BETWEEN 1 AND 200");
                    table.CheckConstraint("ck_contact_messages_email_length", "char_length(email) BETWEEN 3 AND 254");
                    table.CheckConstraint("ck_contact_messages_full_name_length", "char_length(full_name) BETWEEN 1 AND 150");
                    table.CheckConstraint("ck_contact_messages_interest", "interest IN ('trial', 'demo', 'info')");
                    table.CheckConstraint("ck_contact_messages_message_length", "char_length(message) BETWEEN 10 AND 2000");
                    table.CheckConstraint("ck_contact_messages_phone_length", "phone IS NULL OR char_length(phone) BETWEEN 1 AND 30");
                    table.CheckConstraint("ck_contact_messages_status", "status IN ('NEW', 'CONTACTED', 'CLOSED')");
                });

            migrationBuilder.InsertData(
                table: "catalog_features",
                columns: new[] { "id", "category", "created_at", "description", "is_published", "sort_order", "status", "title", "updated_at" },
                values: new object[,]
                {
                    { new Guid("018f0000-0000-7000-8000-000000000001"), "billing", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Facturas, notas de crédito y débito, guías de remisión y retenciones firmadas y enviadas al SRI.", true, 10, "AVAILABLE", "Facturación electrónica SRI", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000002"), "billing", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "PDF provisional y reintentos automáticos cada 2 minutos, 15 minutos o 1 hora, hasta por 24 horas.", true, 20, "AVAILABLE", "Cola de envío con reintentos", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000003"), "billing", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Sigue emitiendo comprobantes aunque el SRI no esté disponible y reintenta cuando vuelve el servicio.", true, 30, "AVAILABLE", "Modo contingencia", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000004"), "billing", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Cotiza antes de cerrar la venta sin salir del ciclo comercial.", true, 40, "AVAILABLE", "Proformas y notas de venta", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000005"), "inventory", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Existencias en tiempo real por sucursal, con descuento automático al vender.", true, 50, "AVAILABLE", "Stock por sucursal", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000006"), "inventory", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Percheros, secciones y lugares con código legible; etiquetas con código de barras por producto o ubicación.", true, 60, "AVAILABLE", "Ubicaciones y etiquetas", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000007"), "inventory", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Ingreso de facturas de compra que actualiza stock y costos, con rechazo de duplicados.", true, 70, "AVAILABLE", "Compras y proveedores", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000008"), "inventory", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Catálogo de vehículos, búsqueda por VIN y compatibilidad documentada.", true, 80, "AVAILABLE", "Compatibilidad vehículo-repuesto", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000009"), "ai", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Consulta stock, precios, márgenes y deudas en lenguaje natural, con datos reales del ERP.", true, 90, "AVAILABLE", "Asistente Vetxi", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000010"), "ai", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Rotación, agotamiento, márgenes y tendencias con períodos configurables de 7 a 365 días.", true, 100, "AVAILABLE", "Análisis con IA", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000011"), "credit", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Saldos por cliente y proveedor, adelantos y vencimientos claros.", true, 110, "AVAILABLE", "Cuentas por cobrar y pagar", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000012"), "credit", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Apertura, movimientos, cierre y arqueo para cuadrar el día.", true, 120, "AVAILABLE", "Caja diaria", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000013"), "reporting", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Ventas, compras, inventario, finanzas, IVA y auditoría, con exportación a Excel y PDF.", true, 130, "AVAILABLE", "Centro de reportes", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000014"), "continuity", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Cola local de operaciones y sincronización automática al reconectar.", true, 140, "AVAILABLE", "Modo offline y sincronización", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000015"), "continuity", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Respaldos AES-256 con copia offsite y verificación de restauración.", true, 150, "AVAILABLE", "Respaldos cifrados", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                    { new Guid("018f0000-0000-7000-8000-000000000016"), "security", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Permisos granulares por módulo y acción, con auditoría de accesos y operaciones.", true, 160, "AVAILABLE", "Roles y permisos", new DateTimeOffset(new DateTime(2026, 12, 26, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) }
                });

            migrationBuilder.CreateIndex(
                name: "ix_catalog_features_category",
                table: "catalog_features",
                column: "category");

            migrationBuilder.CreateIndex(
                name: "ix_catalog_features_published_sort_order",
                table: "catalog_features",
                columns: new[] { "is_published", "sort_order" });

            migrationBuilder.CreateIndex(
                name: "ix_contact_messages_created_at",
                table: "contact_messages",
                column: "created_at");

            migrationBuilder.CreateIndex(
                name: "ix_contact_messages_status_created_at",
                table: "contact_messages",
                columns: new[] { "status", "created_at" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "catalog_features");

            migrationBuilder.DropTable(
                name: "contact_messages");
        }
    }
}
