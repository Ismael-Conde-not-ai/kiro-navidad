# Requirements Document

## Introduction

La aplicación será una SPA de una sola página que permitirá crear una tarjeta de Navidad digital. La persona usuaria podrá elegir entre tres diseños visuales, escribir un mensaje, indicar el destinatario y comprobar el resultado en una vista previa. La experiencia tendrá colores vistosos, composición responsive y controles accesibles, sin requerir registro ni servicios externos.

## Glossary

- **TarjetaNavidadSPA**: Aplicación web de una sola página que se ejecuta en el navegador y permite configurar y visualizar una tarjeta navideña.
- **DisenoAurora**: Diseño de tarjeta con gradientes violeta, rosa y azul, luces suaves y estética luminosa.
- **DisenoBosque**: Diseño de tarjeta con verdes, dorados, formas orgánicas y ornamentación navideña tradicional.
- **DisenoNeon**: Diseño de tarjeta con fondo oscuro, acentos cian, magenta y amarillo, y estética festiva contemporánea.
- **SelectorDiseno**: Control que presenta las tres opciones de diseño y permite elegir una.
- **CampoDestinatario**: Campo de texto destinado al nombre de la persona que recibirá la tarjeta.
- **CampoMensaje**: Área de texto destinada al saludo navideño.
- **VistaPrevia**: Representación visible de la tarjeta con el diseño y los textos seleccionados.
- **AlmacenamientoLocal**: Mecanismo del navegador que conserva la configuración en el mismo dispositivo sin enviar los datos a un servidor.
- **NavegacionTeclado**: Manejo de todos los controles mediante teclado, con foco visible y orden de recorrido coherente.
- **ContrasteAccesible**: Relación de contraste mínima de 4,5:1 para texto normal y 3:1 para texto grande y componentes gráficos esenciales.
- **MovimientoReducido**: Preferencia del sistema operativo que solicita minimizar animaciones y transiciones no esenciales.

## Requirements

### Requisito 1: Elegir entre tres diseños

**Historia de usuario:** Como persona que crea una tarjeta, quiero elegir entre tres diseños navideños para empezar con un estilo que represente mi saludo.

#### Criterios de Aceptación

1.1 WHEN TarjetaNavidadSPA se abre, THE TarjetaNavidadSPA SHALL presentar DisenoAurora, DisenoBosque y DisenoNeon como opciones seleccionables.

1.2 WHEN la persona usuaria activa una opción del SelectorDiseno, THE TarjetaNavidadSPA SHALL aplicar el diseño elegido a la VistaPrevia sin recargar la página.

1.3 WHILE existe un diseño seleccionado, THE TarjetaNavidadSPA SHALL mostrar en el SelectorDiseno qué opción está activa.

1.4 WHEN la persona usuaria cambia de diseño, THE TarjetaNavidadSPA SHALL conservar el contenido de CampoDestinatario y CampoMensaje.

1.5 IF no existe una selección guardada previamente, THEN THE TarjetaNavidadSPA SHALL iniciar con DisenoAurora seleccionado.

### Requisito 2: Personalizar destinatario y mensaje

**Historia de usuario:** Como persona que crea una tarjeta, quiero escribir el nombre del destinatario y un mensaje para que el saludo sea personal.

#### Criterios de Aceptación

2.1 THE TarjetaNavidadSPA SHALL mostrar CampoDestinatario y CampoMensaje con etiquetas visibles y asociadas a cada control.

2.2 THE TarjetaNavidadSPA SHALL limitar CampoDestinatario a 60 caracteres.

2.3 THE TarjetaNavidadSPA SHALL limitar CampoMensaje a 500 caracteres.

2.4 WHEN la persona usuaria modifica CampoDestinatario o CampoMensaje, THE TarjetaNavidadSPA SHALL actualizar la VistaPrevia con el contenido vigente sin recargar la página.

2.5 IF CampoDestinatario está vacío, THEN THE TarjetaNavidadSPA SHALL mostrar el texto «Para ti» como destinatario en la VistaPrevia.

2.6 IF CampoMensaje está vacío, THEN THE TarjetaNavidadSPA SHALL mostrar el texto «¡Feliz Navidad!» como mensaje en la VistaPrevia.

2.7 THE TarjetaNavidadSPA SHALL conservar los saltos de línea introducidos en CampoMensaje al presentar el mensaje en la VistaPrevia.

### Requisito 3: Presentar una vista previa clara

**Historia de usuario:** Como persona que crea una tarjeta, quiero ver el resultado mientras edito para comprobar que el texto y el diseño funcionan juntos.

#### Criterios de Aceptación

3.1 THE TarjetaNavidadSPA SHALL mostrar en la VistaPrevia el diseño seleccionado, el destinatario y el mensaje vigentes.

3.2 THE TarjetaNavidadSPA SHALL mantener el destinatario y el mensaje legibles sobre cualquier elemento decorativo de los tres diseños.

3.3 THE TarjetaNavidadSPA SHALL ajustar los textos largos dentro de la VistaPrevia sin ocultarlos ni provocar desplazamiento horizontal.

3.4 WHILE la VistaPrevia se actualiza, THE TarjetaNavidadSPA SHALL conservar las dimensiones y la posición general de la tarjeta para evitar saltos de composición.

### Requisito 4: Adaptar la experiencia a distintas pantallas

**Historia de usuario:** Como persona usuaria, quiero crear la tarjeta desde un teléfono, una tableta u ordenador para poder usar el dispositivo que tenga disponible.

#### Criterios de Aceptación

4.1 THE TarjetaNavidadSPA SHALL presentar su contenido sin desplazamiento horizontal en anchos de ventana comprendidos entre 320 y 1440 píxeles.

4.2 WHILE el ancho de ventana es inferior a 768 píxeles, THE TarjetaNavidadSPA SHALL organizar los controles y la VistaPrevia en una sola columna.

4.3 WHILE el ancho de ventana es igual o superior a 768 píxeles, THE TarjetaNavidadSPA SHALL organizar los controles y la VistaPrevia en dos áreas diferenciadas.

4.4 THE TarjetaNavidadSPA SHALL mantener controles interactivos con un área táctil mínima de 44 por 44 píxeles.

4.5 WHEN cambia la orientación o el tamaño de la ventana, THE TarjetaNavidadSPA SHALL reajustar la composición sin perder el contenido introducido.

### Requisito 5: Ofrecer una interacción accesible

**Historia de usuario:** Como persona con diferentes capacidades y preferencias de uso, quiero manejar la aplicación con teclado y tecnologías de asistencia para poder crear mi tarjeta sin barreras.

#### Criterios de Aceptación

5.1 THE TarjetaNavidadSPA SHALL permitir seleccionar diseños y editar ambos campos mediante NavegacionTeclado.

5.2 WHILE un control tiene el foco de teclado, THE TarjetaNavidadSPA SHALL mostrar un indicador de foco claramente visible.

5.3 THE TarjetaNavidadSPA SHALL mantener ContrasteAccesible en los textos y controles de la interfaz y de la VistaPrevia.

5.4 THE TarjetaNavidadSPA SHALL comunicar el nombre, el estado seleccionado y la función de cada opción del SelectorDiseno a las tecnologías de asistencia.

5.5 WHILE MovimientoReducido está activo, THE TarjetaNavidadSPA SHALL desactivar las animaciones decorativas no esenciales.

### Requisito 6: Conservar el trabajo localmente

**Historia de usuario:** Como persona que crea una tarjeta, quiero recuperar mi configuración al volver a abrir la página para no perder el trabajo realizado.

#### Criterios de Aceptación

6.1 WHEN cambia el diseño seleccionado o el contenido de CampoDestinatario o CampoMensaje, THE TarjetaNavidadSPA SHALL guardar la configuración vigente en AlmacenamientoLocal.

6.2 WHEN TarjetaNavidadSPA se abre y existe una configuración válida en AlmacenamientoLocal, THE TarjetaNavidadSPA SHALL restaurar el diseño, el destinatario y el mensaje guardados.

6.3 IF la configuración almacenada no es válida o no puede leerse, THEN THE TarjetaNavidadSPA SHALL iniciar con DisenoAurora, CampoDestinatario vacío y CampoMensaje vacío.

6.4 THE TarjetaNavidadSPA SHALL mantener los datos de la configuración en el dispositivo y no transmitirlos a servicios externos.