namespace Vendex.PromoWeb.Contacts.Application;

public sealed record ContactSubmissionResult(
    bool Succeeded,
    Guid? Id,
    IReadOnlyDictionary<string, string[]> Errors)
{
    private static readonly IReadOnlyDictionary<string, string[]> NoErrors =
        new Dictionary<string, string[]>();

    public static ContactSubmissionResult Success(Guid id) => new(true, id, NoErrors);

    public static ContactSubmissionResult Invalid(IReadOnlyDictionary<string, string[]> errors) =>
        new(false, null, errors);
}
