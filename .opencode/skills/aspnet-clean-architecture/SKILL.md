---
name: aspnet-clean-architecture
description: Diseña y revisa backends ASP.NET Core con Clean Architecture y SOLID. Úsala al crear endpoints, casos de uso, entidades, repositorios o proyectos .NET, al preguntar "dónde va esta lógica", o al revisar código C# de backend, aunque no se mencione la arquitectura.
---

# Clean Architecture en ASP.NET Core

## Primero, mira el proyecto
Lee la solución (`.sln`/`.slnx`, `.csproj`, `Program.cs`) y sigue las convenciones que ya existen. No reestructures ni añadas paquetes sin pedirlo. En un CRUD pequeño, propón carpetas dentro de un solo proyecto en vez de cuatro proyectos.

## Capas y regla de dependencia
| Proyecto | Contiene | Puede referenciar |
|---|---|---|
| `Domain` | Entidades, value objects, reglas de negocio | Nada |
| `Application` | Casos de uso, interfaces (puertos), DTOs, validación | `Domain` |
| `Infrastructure` | EF Core, clientes HTTP, correo, archivos | `Application`, `Domain` |
| `Api` | Endpoints o controladores, autenticación, DI | `Application`; `Infrastructure` solo para registrar servicios |

`Domain` no conoce EF Core ni ASP.NET. `HttpContext` e `IActionResult` no salen de `Api`.

## Reglas
- Endpoints delgados: reciben, llaman al caso de uso y traducen el resultado a HTTP.
- No exponer entidades: usar DTOs de entrada y salida.
- Las invariantes viven en la entidad, no en el controlador ni en un servicio "Manager".
- Las interfaces se declaran donde se consumen (`Application`) y se implementan en `Infrastructure`.
- `DbContext` ya es un Unit of Work. Crea repositorios solo si aportan consultas o una frontera real; nunca un repositorio genérico por costumbre.
- E/S siempre `async` y con `CancellationToken`.
- Errores esperados con un tipo resultado; inesperados con un manejador global y `ProblemDetails`.
- Un `Add{Capa}()` por capa para registrar dependencias. Cuidado con un `Singleton` que dependa de un servicio `Scoped`.
- Secretos fuera de `appsettings.json` versionado.

## SOLID, en preguntas
- **SRP:** ¿la clase cambia por más de un motivo?
- **OCP:** ¿un caso nuevo obliga a editar otro `switch` repetido?
- **LSP:** ¿alguna implementación lanza `NotSupportedException`?
- **ISP:** ¿los consumidores usan solo una parte de la interfaz?
- **DIP:** ¿la lógica de negocio crea con `new` su infraestructura?

## Patrones
Aplica uno solo si resuelve un problema presente: Strategy (reglas intercambiables), Factory (construcción compleja), Decorator (caché o logs), Adapter (APIs externas). CQRS o un mediador solo si el tamaño lo justifica.

## Al revisar
Informa los hallazgos ordenados por impacto: `archivo:línea`, problema, consecuencia y el cambio mínimo. No modifiques código si solo pidieron revisión. Si está bien, dilo.
