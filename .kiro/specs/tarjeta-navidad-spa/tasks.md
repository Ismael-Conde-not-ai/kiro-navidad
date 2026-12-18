# Implementation Plan

## Overview

La implementación avanzará desde la base técnica hacia el estado persistente, los componentes de edición, el sistema visual y la verificación integral. Cada fase deja una parte ejecutable de la SPA y mantiene trazabilidad con los requisitos.

## Tasks

- [x] 1. Configurar la base de la SPA
  - [x] 1.1 Crear el proyecto con Vite, React y TypeScript en modo `strict`, configurar ESLint y Prettier, y preparar la estructura de componentes, estado, temas y pruebas.
    - _Requirements: 4.1_
  - [x] 1.2 Configurar Vitest, Testing Library, Playwright y comprobaciones de accesibilidad para ejecutar pruebas sin modo watch.
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 2. Implementar estado y persistencia local
  - [x] 2.1 Definir `CardState`, `DesignId`, `ThemeDefinition`, los valores por defecto y el registro de los tres temas.
    - _Requirements: 1.1, 1.5_
  - [x] 2.2 Implementar la validación de la configuración almacenada y el hook `useCardState` con lectura, escritura y recuperación segura de AlmacenamientoLocal.
    - _Requirements: 1.4, 1.5, 6.1, 6.2, 6.3, 6.4_
  - [x] 2.3 Escribir pruebas unitarias para valores por defecto, datos corruptos, límites de texto, cambios de estado y tolerancia a fallos de almacenamiento.
    - _Requirements: 1.5, 6.1, 6.2, 6.3, 6.4_

- [x] 3. Construir el configurador y la vista previa
  - [x] 3.1 Implementar `CardFields` con etiquetas visibles, límites de 60 y 500 caracteres y actualización inmediata del estado.
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  - [x] 3.2 Implementar `DesignSelector` con las tres opciones, miniaturas, indicador visual, semántica accesible y operación por teclado.
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 5.1, 5.4_
  - [x] 3.3 Implementar `CardPreview` con contenido dinámico, textos de reserva, conservación de saltos de línea y ajuste de textos largos sin desplazamiento horizontal.
    - _Requirements: 2.4, 2.5, 2.6, 2.7, 3.1, 3.2, 3.3, 3.4_
  - [x] 3.4 Integrar `App`, `CardConfigurator`, `DesignSelector`, `CardFields` y `CardPreview` sobre una única fuente de estado.
    - _Requirements: 1.2, 1.4, 2.4, 3.1_
  - [x] 3.5 Escribir pruebas de componentes para selección de temas, conservación de textos, actualización en vivo, etiquetas, nombres accesibles y estados seleccionados.
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 2.1, 2.4, 2.5, 2.6, 2.7, 5.4_

- [x] 4. Aplicar el sistema visual responsive y accesible
  - [x] 4.1 Implementar los temas Aurora, Bosque y Neón con tokens CSS, fondos, ornamentación y superficies que preserven la legibilidad.
    - _Requirements: 1.1, 3.2, 5.3_
  - [x] 4.2 Implementar la composición de una columna por debajo de 768 píxeles, dos áreas desde 768 píxeles, objetivos táctiles de 44 píxeles y dimensiones estables de la tarjeta.
    - _Requirements: 3.3, 3.4, 4.1, 4.2, 4.3, 4.4, 4.5_
  - [x] 4.3 Añadir foco visible, estilos de interacción, transiciones discretas y desactivación de animaciones decorativas con movimiento reducido.
    - _Requirements: 5.1, 5.2, 5.5_
  - [x] 4.4 Ejecutar comprobaciones de accesibilidad sobre la interfaz y los tres temas, corrigiendo contraste, nombres y navegación por teclado.
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 5. Checkpoint de integración y entrega
  - [x] 5.1 Escribir y ejecutar el recorrido extremo a extremo que edita una tarjeta, cambia de diseño, recarga la página y comprueba la restauración local.
    - _Requirements: 1.2, 2.4, 6.1, 6.2, 6.3, 6.4_
  - [x] 5.2 Verificar los tres diseños en anchos de 320, 768, 1024 y 1440 píxeles, ejecutar toda la suite de pruebas y generar la compilación de producción.
    - _Requirements: 1.1, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3, 4.4, 4.5, 5.3_

## Notes

No hay tareas opcionales ni pruebas basadas en propiedades. La estrategia de verificación se concentra en pruebas unitarias, de componentes, integración y recorridos de usuario porque el alcance es principalmente UI, responsive y persistencia local.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2"] },
    { "id": 1, "tasks": ["2.1"] },
    { "id": 2, "tasks": ["2.2"] },
    { "id": 3, "tasks": ["2.3"] },
    { "id": 4, "tasks": ["3.1", "3.2", "3.3"] },
    { "id": 5, "tasks": ["3.4"] },
    { "id": 6, "tasks": ["3.5"] },
    { "id": 7, "tasks": ["4.1", "4.2"] },
    { "id": 8, "tasks": ["4.3"] },
    { "id": 9, "tasks": ["4.4"] },
    { "id": 10, "tasks": ["5.1"] },
    { "id": 11, "tasks": ["5.2"] }
  ]
}
```