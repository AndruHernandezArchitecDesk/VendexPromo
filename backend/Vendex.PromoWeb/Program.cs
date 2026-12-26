using System.Threading.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Vendex.PromoWeb.Catalog.Api;
using Vendex.PromoWeb.Catalog.Application;
using Vendex.PromoWeb.Catalog.Infrastructure;
using Vendex.PromoWeb.Contacts.Api;
using Vendex.PromoWeb.Contacts.Application;
using Vendex.PromoWeb.Contacts.Infrastructure;
using Vendex.PromoWeb.Infrastructure.Persistence;
using Vendex.PromoWeb.Shared.Exceptions;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddSingleton(TimeProvider.System);

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? throw new InvalidOperationException(
        "Falta la cadena de conexión 'ConnectionStrings:DefaultConnection'.");

builder.Services.AddDbContext<PromoDbContext>(options => options.UseNpgsql(connectionString));

builder.Services.AddScoped<IContactMessageRepository, ContactMessageRepository>();
builder.Services.AddScoped<SubmitContactMessage>();
builder.Services.AddScoped<ICatalogFeatureRepository, CatalogFeatureRepository>();
builder.Services.AddScoped<GetPublicFeatures>();

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
builder.Services.AddCors(options =>
{
    options.AddPolicy("frontend", policy =>
    {
        if (allowedOrigins.Length > 0)
        {
            policy.WithOrigins(allowedOrigins).AllowAnyHeader().AllowAnyMethod();
        }
    });
});

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddPolicy("public-forms", httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            partitionKey: httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            factory: _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 5,
                Window = TimeSpan.FromMinutes(1),
                QueueLimit = 0,
                AutoReplenishment = true,
            }));
});

var app = builder.Build();

app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();

    using var scope = app.Services.CreateScope();
    var db = scope.ServiceProvider.GetRequiredService<PromoDbContext>();
    await db.Database.MigrateAsync();
}

app.UseCors("frontend");
app.UseRateLimiter();

app.MapGet("/api/health", async (PromoDbContext db, CancellationToken cancellationToken) =>
{
    var canConnect = await db.Database.CanConnectAsync(cancellationToken);
    return Results.Ok(new
    {
        status = "ok",
        database = canConnect ? "up" : "down",
    });
}).WithTags("Health");

app.MapCatalogEndpoints();
app.MapContactEndpoints();

app.Run();

public partial class Program;
