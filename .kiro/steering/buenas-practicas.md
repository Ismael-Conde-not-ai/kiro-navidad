---
inclusion: always
---

# Buenas prácticas

## Idioma y nombres

- Textos de la interfaz en español. Identificadores de código, nombres de archivo y comentarios técnicos en inglés.
- Componentes en PascalCase (`CardPreview.tsx`), hooks con prefijo `use` (`useCardState.ts`), funciones y variables en camelCase.
- Los textos visibles reutilizados (por ejemplo «Para ti» y «¡Feliz Navidad!») se definen como constantes en un solo lugar.

## TypeScript

- `strict: true`. No usar `any`; usar `unknown` y estrechar el tipo con validación.
- `DesignId` es una unión de literales. Usar `satisfies` o `Record<DesignId, ...>` para que el compilador detecte temas incompletos.
- Exportaciones con nombre; evitar `export default`.

## React

- Componentes de función con props tipadas. Sin efectos secundarios durante el render.
- Usar `useEffect` solo para sincronizar con `localStorage`; no para derivar estado.
- Calcular los valores derivados (textos de reserva, tema activo) durante el render.
- Inputs controlados con `maxLength` nativo para los límites de 60 y 500 caracteres.

## CSS y responsive

- Mobile-first. El cambio a dos columnas ocurre con `@media (min-width: 768px)`.
- Usar `clamp()` para tipografía fluida y container queries para adaptar el interior de la tarjeta a su ancho.
- Reservar el tamaño de la tarjeta con `aspect-ratio` o dimensiones mínimas para evitar saltos de composición.
- Textos largos con `overflow-wrap: anywhere`. No usar anchos fijos en píxeles que superen 320 px.
- Preferir propiedades lógicas (`margin-inline`, `padding-block`).
- Áreas táctiles de al menos 44 × 44 px.
- Animar solo `opacity`, `transform`, `color` y `filter`. Envolver las animaciones decorativas en `@media (prefers-reduced-motion: no-preference)`.

## Accesibilidad

- Objetivo WCAG 2.2 nivel AA. Contraste mínimo de 4,5:1 en texto normal y 3:1 en texto grande y componentes gráficos.
- `<html lang="es">` y HTML semántico: `header`, `main`, `form`, `fieldset` y `legend`.
- El selector de diseños usa `input type="radio"` nativos dentro de un `fieldset`. No reimplementar la semántica con `div` y ARIA.
- Cada campo tiene un `<label>` visible asociado con `htmlFor`.
- Estilo `:focus-visible` con contorno de al menos 2 px y contraste suficiente en los tres temas. Nunca `outline: none` sin alternativa.
- Adornos con `aria-hidden="true"` y `pointer-events: none`.

## Rendimiento

- Sin dependencias visuales pesadas. Adornos con CSS y SVG en línea.
- Fuentes propias en formato `woff2` con `font-display: swap`, o pila de fuentes del sistema.
- Revisar el tamaño del bundle tras añadir cualquier dependencia.

## Pruebas

- Ejecutar siempre en modo de una sola pasada: `npx vitest run` y `npx playwright test`. Nunca en modo watch.
- En Testing Library, consultar por rol y etiqueta (`getByRole`, `getByLabelText`). Evitar `data-testid` salvo que no exista alternativa accesible.
- Probar comportamiento visible, no detalles de implementación.
- Playwright cubre los anchos de 320, 768, 1024 y 1440 px y la emulación de `prefers-reduced-motion`.
- Incluir una comprobación con axe para cada uno de los tres temas.

## Calidad

- ESLint con las reglas recomendadas de TypeScript y React Hooks; Prettier para formato.
- Antes de dar una tarea por terminada: el tipado compila, el linter no da errores y las pruebas pasan.
- Cambios pequeños y acotados a la tarea. No refactorizar código ajeno a la tarea en curso.
