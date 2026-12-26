using Vendex.PromoWeb.Contacts.Domain;

namespace Vendex.PromoWeb.Contacts.Application;

public sealed class SubmitContactMessage(IContactMessageRepository repository, TimeProvider timeProvider)
{
    public async Task<ContactSubmissionResult> HandleAsync(
        ContactRequest request,
        CancellationToken cancellationToken)
    {
        var errors = ContactRequestValidator.Validate(request);
        if (errors.Count > 0)
        {
            return ContactSubmissionResult.Invalid(errors);
        }

        var phone = string.IsNullOrWhiteSpace(request.Phone) ? null : request.Phone.Trim();

        var message = ContactMessage.Create(
            request.FullName!.Trim(),
            request.CompanyName!.Trim(),
            request.Email!.Trim().ToLowerInvariant(),
            phone,
            request.Interest!.Trim().ToLowerInvariant(),
            request.Message!.Trim(),
            timeProvider.GetUtcNow());

        await repository.AddAsync(message, cancellationToken);

        return ContactSubmissionResult.Success(message.Id);
    }
}
