# Vendex Promo Web — Frontend

React 19 + TypeScript + Vite. Las instrucciones completas para levantar el
proyecto (backend, base de datos y frontend) están en el
[`README.md` de la raíz](../README.md).

```bash
npm install
npm run dev      # http://localhost:5173, con proxy /api -> http://localhost:5272
npm run lint
npm run build
```

Contenido principal:

- `src/modules/landing/LandingPage.tsx`: composición de la landing.
- `src/modules/landing/components/`: secciones (hero, módulos, SRI, Vetxi,
  cómo funciona, FAQ, contacto, cabecera y pie).
- `src/modules/landing/content.ts`: textos y datos de la landing.
- `src/modules/landing/landing.css`: estilos de la landing.
- `src/shared/services/contactApi.ts`: cliente del formulario de contacto.
- `src/shared/components/`: logo, marca de Vetxi e íconos.
- `src/index.css`: tokens de diseño y estilos base globales.
