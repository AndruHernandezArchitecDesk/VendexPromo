using System.Net.Mail;
using Vendex.PromoWeb.Contacts.Domain;

namespace Vendex.PromoWeb.Contacts.Application;

public static class ContactRequestValidator
{
    public static Dictionary<string, string[]> Validate(ContactRequest request)
    {
        var errors = new Dictionary<string, string[]>(StringComparer.Ordinal);

        var fullName = request.FullName?.Trim();
        if (string.IsNullOrWhiteSpace(fullName))
        {
            errors["fullName"] = ["Ingresa tu nombre."];
        }
        else if (fullName.Length > ContactMessage.FullNameMaxLength)
        {
            errors["fullName"] = [$"El nombre no puede superar los {ContactMessage.FullNameMaxLength} caracteres."];
        }

        var companyName = request.CompanyName?.Trim();
        if (string.IsNullOrWhiteSpace(companyName))
        {
            errors["companyName"] = ["Ingresa el nombre de tu empresa."];
        }
        else if (companyName.Length > ContactMessage.CompanyNameMaxLength)
        {
            errors["companyName"] = [$"El nombre de la empresa no puede superar los {ContactMessage.CompanyNameMaxLength} caracteres."];
        }

        var email = request.Email?.Trim();
        if (string.IsNullOrWhiteSpace(email))
        {
            errors["email"] = ["Ingresa tu correo electrónico."];
        }
        else if (email.Length > ContactMessage.EmailMaxLength || !IsValidEmail(email))
        {
            errors["email"] = ["Ingresa un correo electrónico válido."];
        }

        var phone = request.Phone?.Trim();
        if (!string.IsNullOrWhiteSpace(phone) && phone.Length > ContactMessage.PhoneMaxLength)
        {
            errors["phone"] = [$"El teléfono no puede superar los {ContactMessage.PhoneMaxLength} caracteres."];
        }

        var interest = request.Interest?.Trim().ToLowerInvariant();
        if (string.IsNullOrWhiteSpace(interest) || !ContactInterest.Allowed.Contains(interest))
        {
            errors["interest"] = ["Selecciona el motivo de tu consulta."];
        }

        var message = request.Message?.Trim();
        if (string.IsNullOrWhiteSpace(message))
        {
            errors["message"] = ["Cuéntanos brevemente qué necesitas."];
        }
        else if (message.Length < ContactMessage.MessageMinLength)
        {
            errors["message"] = [$"El mensaje debe tener al menos {ContactMessage.MessageMinLength} caracteres."];
        }
        else if (message.Length > ContactMessage.MessageMaxLength)
        {
            errors["message"] = [$"El mensaje no puede superar los {ContactMessage.MessageMaxLength} caracteres."];
        }

        return errors;
    }

    private static bool IsValidEmail(string email)
    {
        if (email.Contains(' ') || !MailAddress.TryCreate(email, out var address))
        {
            return false;
        }

        return string.Equals(address.Address, email, StringComparison.OrdinalIgnoreCase);
    }
}
