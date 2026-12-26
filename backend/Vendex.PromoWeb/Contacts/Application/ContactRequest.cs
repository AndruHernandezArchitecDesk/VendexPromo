namespace Vendex.PromoWeb.Contacts.Application;

public sealed record ContactRequest(
    string? FullName,
    string? CompanyName,
    string? Email,
    string? Phone,
    string? Interest,
    string? Message);
