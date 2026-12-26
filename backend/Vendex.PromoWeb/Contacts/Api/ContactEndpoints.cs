using Vendex.PromoWeb.Contacts.Application;

namespace Vendex.PromoWeb.Contacts.Api;

public static class ContactEndpoints
{
    public static IEndpointRouteBuilder MapContactEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/public").WithTags("Public Contact");

        group.MapPost("/contact", async (
                ContactRequest request,
                SubmitContactMessage useCase,
                CancellationToken cancellationToken) =>
            {
                var result = await useCase.HandleAsync(request, cancellationToken);
                if (!result.Succeeded)
                {
                    return Results.ValidationProblem(
                        result.Errors,
                        title: "Revisa los datos del formulario.");
                }

                return Results.Json(
                    new
                    {
                        id = result.Id,
                        message = "Recibimos tu solicitud. Te contactaremos pronto.",
                    },
                    statusCode: StatusCodes.Status201Created);
            })
            .RequireRateLimiting("public-forms")
            .WithName("SubmitPublicContact")
            .Produces(StatusCodes.Status201Created)
            .ProducesValidationProblem()
            .Produces(StatusCodes.Status429TooManyRequests);

        return app;
    }
}
