# Design Document

## Overview

TarjetaNavidadSPA será una aplicación cliente sin backend. La pantalla combinará un editor compacto con una vista previa persistente, actualizada de forma síncrona a partir de un único estado. Los tres diseños compartirán la misma estructura de contenido y se diferenciarán mediante tokens de color, tipografía, fondos y ornamentación.

La dirección visual usará una composición tipo bento, gradientes expresivos, profundidad suave y microinteracciones discretas. La legibilidad tendrá prioridad sobre los efectos decorativos. La interfaz será responsive, accesible por teclado y respetará la preferencia de movimiento reducido.

## Key Decisions

- **React, TypeScript y Vite**: base adecuada para una SPA pequeña, con tipado del estado y arranque de desarrollo sencillo.
- **CSS con propiedades personalizadas**: cada diseño se implementará como un tema aislado, sin duplicar la estructura de la tarjeta.
- **Estado centralizado en un hook**: formulario, selector y vista previa consumirán la misma fuente de verdad.
- **Persistencia local versionada**: se guardará únicamente en el navegador y se validará antes de restaurarse.
- **Sin dependencias visuales pesadas**: los adornos se crearán con CSS y SVG en línea para reducir carga y evitar recursos externos.
- **Mejora progresiva de movimiento**: las transiciones serán opcionales y se desactivarán cuando el sistema solicite movimiento reducido.

## Architecture

```mermaid
flowchart LR
    U[Persona usuaria] --> A[App]
    A --> C[CardConfigurator]
    A --> P[CardPreview]
    C --> D[DesignSelector]
    C --> F[CardFields]
    A --> H[useCardState]
    D --> H
    F --> H
    H --> P
    H --> V[validateCardState]
    V --> L[(AlmacenamientoLocal)]
    L --> V
```

La aplicación tendrá tres capas:

1. **Presentación**: componentes de formulario, selección de tema y tarjeta.
2. **Estado**: hook que centraliza cambios, valores por defecto, persistencia y restauración.
3. **Temas**: definiciones declarativas y hojas de estilo asociadas a cada diseño.

No habrá llamadas de red después de cargar los recursos de la aplicación. Los datos del destinatario y del mensaje no saldrán del dispositivo.

## User Experience and Visual Design

### Composición

- Un encabezado breve presentará el propósito de la herramienta sin ocupar espacio innecesario.
- En pantallas de al menos 768 píxeles, el editor ocupará una columna y la vista previa otra. La vista previa podrá permanecer visible mediante posicionamiento sticky cuando haya espacio vertical suficiente.
- En pantallas menores de 768 píxeles, el selector y los campos aparecerán primero y la tarjeta después, en una sola columna.
- Los controles usarán superficies claras, bordes suaves y sombras moderadas. El fondo general tendrá un degradado sutil para reforzar la identidad festiva sin competir con la tarjeta.

### Selector de diseños

Cada opción incluirá nombre, una miniatura con sus colores y un estado seleccionado visible. Las miniaturas serán decorativas y no sustituirán a las etiquetas textuales. El selector funcionará como un grupo de controles de opción con nombre accesible y estado programático.

### Temas

- **Aurora**: gradiente violeta, rosa y azul; halos luminosos; sensación etérea.
- **Bosque**: verdes profundos, detalles dorados y ornamentación tradicional.
- **Neón**: fondo oscuro, acentos cian, magenta y amarillo; brillo controlado.

Los textos se colocarán sobre superficies con contraste suficiente. Los adornos serán elementos no interactivos, se ocultarán a tecnologías de asistencia y nunca interceptarán eventos de puntero.

### Movimiento y feedback

Los cambios de tema podrán animar color, opacidad y brillo con transiciones cortas. La escritura actualizará la vista previa inmediatamente. No se usarán animaciones que desplacen la tarjeta ni modales que interrumpan la edición. Con movimiento reducido activo, se eliminarán transiciones decorativas y destellos.

## Components and Interfaces

### `App`

Compone el encabezado, `CardConfigurator` y `CardPreview`. Obtiene el estado desde `useCardState` y distribuye valores y callbacks.

### `CardConfigurator`

Agrupa el selector y los campos. No contiene lógica de persistencia.

### `DesignSelector`

Recibe `value` y `onChange`. Presenta las tres opciones, admite selección por teclado y expone el nombre y estado de cada una.

### `CardFields`

Contiene dos controles con etiqueta visible:

- Destinatario: longitud máxima de 60 caracteres.
- Mensaje: área multilínea con longitud máxima de 500 caracteres.

Los cambios se propagan al estado sin esperar a un envío de formulario.

### `CardPreview`

Recibe un estado ya validado y un tema. Renderiza destinatario, mensaje y adornos. Aplica textos de reserva cuando los campos están vacíos y conserva los saltos de línea del mensaje. El contenido largo se ajusta con wrapping y no modifica el ancho del documento.

### `useCardState`

Encapsula:

- Estado inicial y valores por defecto.
- Actualización de diseño, destinatario y mensaje.
- Lectura segura de almacenamiento local.
- Escritura de la configuración tras cada cambio válido.
- Recuperación ante datos corruptos o no disponibles.

### `themeRegistry`

Mapa tipado de identificadores de diseño a metadatos de presentación. Evita condicionales dispersos y permite que selector y tarjeta compartan las mismas definiciones.

## Data Models

```ts
type DesignId = 'aurora' | 'bosque' | 'neon';

interface CardState {
  designId: DesignId;
  recipient: string;
  message: string;
}

interface StoredCardState extends CardState {
  version: 1;
}

interface ThemeDefinition {
  id: DesignId;
  name: string;
  description: string;
}
```

El estado inicial será:

```ts
const DEFAULT_CARD_STATE: CardState = {
  designId: 'aurora',
  recipient: '',
  message: '',
};
```

La clave de almacenamiento será `tarjeta-navidad:state`. Antes de restaurar se comprobarán la versión, el identificador del diseño y los tipos y límites de los textos. Los valores inválidos se descartan como conjunto y se aplican los valores por defecto.

## Error Handling

- **JSON inválido o estructura inesperada**: ignorar la configuración y usar el estado inicial.
- **Diseño desconocido**: descartar la configuración almacenada para evitar un tema sin representación.
- **Textos que exceden los límites**: no restaurarlos; usar el estado inicial.
- **Almacenamiento no disponible o cuota agotada**: mantener la edición funcional en memoria y omitir nuevas escrituras sin mostrar errores técnicos.
- **Contenido vacío**: representar «Para ti» y «¡Feliz Navidad!» solo en la vista previa, sin modificar los campos.
- **Texto largo**: ajustar líneas dentro de la tarjeta y conservar el contenido completo.

## Testing Strategy

No se usarán pruebas basadas en propiedades: el alcance principal es renderizado de UI, adaptación visual y persistencia con efectos laterales. Se priorizarán pruebas de componentes y recorridos de usuario con casos concretos.

### Unit tests

- Validación de estado almacenado: versión, diseño, tipos y límites.
- Valores por defecto ante datos ausentes o corruptos.
- Conservación de saltos de línea y selección de textos de reserva.

### Component tests

- Renderizado de las tres opciones y selección de cada tema.
- Actualización inmediata de destinatario y mensaje.
- Conservación del contenido al cambiar de diseño.
- Asociación de etiquetas, nombres accesibles y estados seleccionados.
- Comportamiento de foco y operación con teclado.

### Integration and end-to-end tests

- Crear una tarjeta, cambiar de tema y recargar para comprobar la restauración.
- Verificar los tres diseños en anchos de 320, 768, 1024 y 1440 píxeles.
- Comprobar ausencia de desplazamiento horizontal y áreas táctiles mínimas.
- Revisar contraste con una comprobación automatizada de accesibilidad y revisión manual de los tres temas.
- Emular movimiento reducido y verificar que no se ejecutan animaciones decorativas.

## Requirements Coverage

| Requisito | Decisiones de diseño |
|---|---|
| 1 | `DesignSelector`, `themeRegistry`, estado inicial Aurora y actualización sin recarga |
| 2 | `CardFields`, límites nativos, estado compartido y textos de reserva |
| 3 | `CardPreview`, superficies de contraste, wrapping y contenedor de dimensiones estables |
| 4 | Composición de una o dos columnas, unidades fluidas y objetivos táctiles de 44 píxeles |
| 5 | Semántica de formularios, foco visible, contraste y media query de movimiento reducido |
| 6 | `useCardState`, almacenamiento local versionado, validación y tolerancia a fallos |