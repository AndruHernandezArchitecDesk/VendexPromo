---
name: aspnet-simple-design
description: Simplifica y refactoriza código C# de ASP.NET Core en pasos pequeños. Úsala al pedir limpiar, refactorizar o mejorar código, quitar duplicación o redundancia, o revisar code smells, aunque no se diga "refactor".
---

# Diseño simple y refactorización en C#

## Prioridades (en orden)
1. El código funciona y las pruebas pasan.
2. Los nombres revelan la intención.
3. Cada regla de negocio está en un solo lugar.
4. Tiene las menos piezas posibles.

## Señales a buscar
- Validaciones, mapeos o consultas LINQ repetidas.
- Métodos largos, muchos parámetros o banderas booleanas.
- Controladores o servicios que hacen de todo.
- Interfaces con una sola implementación que no aíslan nada.
- `catch` que oculta errores, `.Result` o `.Wait()`, consultas N+1.
- Código muerto y comentarios que repiten el código.

No unifiques código que solo se parece: si cambia por motivos distintos, déjalo separado.

## Forma de trabajo
1. Ejecuta `dotnet build` y `dotnet test` antes de tocar nada.
2. Si no hay pruebas del comportamiento a cambiar, escríbelas primero.
3. Un cambio pequeño a la vez, sin alterar el comportamiento; compila y prueba.
4. Separa la refactorización de las funciones nuevas y correcciones. Si ves un bug, avísalo.
5. Al final, resume qué cambió y qué quedó sin verificar.
