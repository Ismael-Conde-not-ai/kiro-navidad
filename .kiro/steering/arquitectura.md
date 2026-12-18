---
inclusion: always
---

# Arquitectura

## Stack

- SPA cliente con Vite, React y TypeScript en modo `strict`. Usar las versiones estables actuales.
- Sin backend, sin rutas de servidor y sin llamadas de red en tiempo de ejecución.
- Estilos con CSS nativo y propiedades personalizadas. No añadir frameworks CSS ni librerías de componentes.
- Pruebas con Vitest, Testing Library, Playwright y axe.

## Estructura de carpetas

```
src/
  components/   Componentes de presentación (App, CardConfigurator, DesignSelector, CardFields, CardPreview)
  state/        useCardState, valores por defecto y validación del estado almacenado
  themes/       themeRegistry y una hoja de estilo por diseño (aurora.css, bosque.css, neon.css)
  styles/       Tokens globales, reset, layout y utilidades de accesibilidad
  lib/          Funciones puras sin dependencias de React (por ejemplo, acceso a almacenamiento)
tests/
  e2e/          Recorridos de Playwright
```

Las pruebas unitarias y de componentes se colocan junto al archivo que prueban con el sufijo `.test.ts` o `.test.tsx`.

## Flujo de datos

- `useCardState` es la única fuente de verdad para `designId`, `recipient` y `message`.
- Los componentes reciben valores y callbacks por props. No leen ni escriben `localStorage` directamente.
- `CardPreview` es un componente de presentación puro: mismo estado, mismo resultado.
- No introducir librerías de estado global ni Context mientras el árbol tenga un solo nivel de distribución.

## Temas

- Cada diseño se registra en `themeRegistry` con su `DesignId`, nombre y descripción.
- La tarjeta aplica el tema con un atributo `data-theme` y las variables CSS del archivo del tema.
- Los componentes no contienen condicionales por tema. Añadir un diseño nuevo debe requerir solo una entrada en el registro y una hoja de estilo.
- Los adornos son SVG en línea estáticos o CSS. No cargar imágenes ni fuentes desde terceros.

## Persistencia

- Todo acceso a `localStorage` pasa por un único módulo en `src/lib/` o `src/state/`.
- La clave es `tarjeta-navidad:state` y el objeto guardado incluye `version`.
- Un cambio incompatible del formato incrementa `version`; las versiones desconocidas se descartan.

## Dependencias

- Antes de añadir una dependencia de ejecución, comprobar si la plataforma web o React ya resuelve el problema.
- Toda dependencia nueva debe justificarse en el mensaje de cambio o en la tarea correspondiente.
