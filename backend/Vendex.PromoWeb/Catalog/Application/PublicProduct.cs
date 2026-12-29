namespace Vendex.PromoWeb.Catalog.Application;

public sealed record AiAgentInfo(string Name, string Description);

public sealed record PublicProductOverview(
    string Name,
    string Version,
    string Tagline,
    string Summary,
    AiAgentInfo AiAgent,
    IReadOnlyList<string> Pillars);

public static class PublicProduct
{
    public static readonly PublicProductOverview Overview = new(
        Name: "Vendex",
        Version: "2.0",
        Tagline: "Más que un ERP, un aliado inteligente",
        Summary: "ERP de mostrador con facturación electrónica para Ecuador, inventario por sucursal, crédito, caja y reportería, potenciado con el agente de IA Vetxi.",
        AiAgent: new AiAgentInfo(
            "Vetxi",
            "Asistente conversacional que consulta los datos reales del negocio con herramientas de solo lectura."),
        Pillars:
        [
            "Facturación electrónica y SRI",
            "Inventario por sucursal y ubicaciones",
            "Crédito, caja y reportería",
            "Agente de IA sobre datos reales",
        ]);
}
