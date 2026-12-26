namespace Vendex.PromoWeb.Contacts.Domain;

public static class ContactInterest
{
    public const string Trial = "trial";
    public const string Demo = "demo";
    public const string Info = "info";

    public static readonly IReadOnlySet<string> Allowed = new HashSet<string>(StringComparer.Ordinal)
    {
        Trial,
        Demo,
        Info,
    };
}

public static class ContactMessageStatus
{
    public const string New = "NEW";
}

public sealed class ContactMessage
{
    public const int FullNameMaxLength = 150;
    public const int CompanyNameMaxLength = 200;
    public const int EmailMaxLength = 254;
    public const int PhoneMaxLength = 30;
    public const int MessageMinLength = 10;
    public const int MessageMaxLength = 2000;

    public Guid Id { get; private set; }

    public string FullName { get; private set; } = string.Empty;

    public string CompanyName { get; private set; } = string.Empty;

    public string Email { get; private set; } = string.Empty;

    public string? Phone { get; private set; }

    public string Interest { get; private set; } = ContactInterest.Demo;

    public string Message { get; private set; } = string.Empty;

    public string Status { get; private set; } = ContactMessageStatus.New;

    public DateTimeOffset CreatedAt { get; private set; }

    private ContactMessage()
    {
    }

    public static ContactMessage Create(
        string fullName,
        string companyName,
        string email,
        string? phone,
        string interest,
        string message,
        DateTimeOffset createdAt)
    {
        if (string.IsNullOrWhiteSpace(fullName) || fullName.Length > FullNameMaxLength)
        {
            throw new ArgumentException("El nombre no es válido.", nameof(fullName));
        }

        if (string.IsNullOrWhiteSpace(companyName) || companyName.Length > CompanyNameMaxLength)
        {
            throw new ArgumentException("La empresa no es válida.", nameof(companyName));
        }

        if (string.IsNullOrWhiteSpace(email) || email.Length > EmailMaxLength || !email.Contains('@'))
        {
            throw new ArgumentException("El correo no es válido.", nameof(email));
        }

        if (phone is not null && phone.Length > PhoneMaxLength)
        {
            throw new ArgumentException("El teléfono no es válido.", nameof(phone));
        }

        if (!ContactInterest.Allowed.Contains(interest))
        {
            throw new ArgumentException("El interés no es válido.", nameof(interest));
        }

        if (string.IsNullOrWhiteSpace(message) || message.Length < MessageMinLength || message.Length > MessageMaxLength)
        {
            throw new ArgumentException("El mensaje no es válido.", nameof(message));
        }

        return new ContactMessage
        {
            Id = Guid.CreateVersion7(),
            FullName = fullName,
            CompanyName = companyName,
            Email = email,
            Phone = phone,
            Interest = interest,
            Message = message,
            Status = ContactMessageStatus.New,
            CreatedAt = createdAt.ToUniversalTime(),
        };
    }
}
