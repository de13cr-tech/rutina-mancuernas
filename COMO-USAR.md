# Cómo usar la web

**Abrir en la computadora:** doble clic en `index.html`. No necesita internet ni instalar nada. Usá siempre el mismo navegador: ahí queda guardado tu registro.

**Entrenar:** en Hoy, deslizá para ver los días de la rutina y tocá «Empezar». La sesión te lleva de un ejercicio al otro. «Empezar» en cada serie cuenta las repeticiones al tempo del ejercicio; «Ya la hice» anota sin contar. Si salís a media sesión, el avance se conserva.

**El peso:** tocá la mancuerna para cargar o quitar discos. Solo aparecen los pesos que se arman con tu equipo.

**Cuántas más podías:** al terminar las series de un ejercicio, tocá cuántas repeticiones te quedaban. Con ese dato y las repeticiones, la web decide cuándo subir de peso.

**Todas las series juntas:** el botón de la lista, arriba a la derecha, abre la planilla para anotar o corregir a mano.

**Copia de seguridad:** en Progreso, «Exportar». Ese archivo se puede importar en otro navegador, combinándolo con lo que haya o reemplazándolo.

## Publicada, en el teléfono

Los pasos para publicarla están en `cloudflare/LEEME.md`.

**Instalarla en un iPhone:** abrí la dirección en Safari y tocá Compartir → «Agregar a inicio». Queda con su ícono y a pantalla completa. Registrá siempre desde ese ícono: lo que se anota en Safari se guarda aparte.

**Instalarla en Android:** abrila en Chrome y, en el menú, tocá «Agregar a la pantalla principal».

**Un solo historial:** cada dispositivo guarda el suyo hasta que los conectás, una sola vez, con un código. En el que ya está conectado: Progreso → «Vincular otro dispositivo». En el nuevo: Progreso → «Escribir un código». Si la misma sesión se editó en los dos, queda la edición más reciente.

**Qué se ve en la dirección pública:** la rutina, la técnica y las reglas. Tu registro no.

**Sin internet:** abre y registra igual. Al volver la conexión sube lo pendiente.

## Cambiar el contenido

**La rutina, el equipo o las reglas:** el [README](README.md) explica cómo. Después de editar hay que correr `node herramientas/actualizar-datos.mjs` y, si la web está publicada, volver a publicarla.

**El peso de la barra:** corregilo en `programa.equipo.barraKg` y corré lo mismo. Las sesiones ya anotadas se ajustan solas, porque guardan también las libras.

**Las figuras:** `figuras/<id>.webp` es una hoja con los cuadros del movimiento y `figuras/<id>-m.webp`, la miniatura. Las medidas están en `js/figuras.js`. Un ejercicio sin figura funciona igual, solo con el texto.

## Qué hay en cada archivo

| Archivo | Contenido |
|---|---|
| `js/storage.js` | Guardar, exportar, importar y sincronizar |
| `js/logica.js` | Reglas de progresión, discos y semana suave |
| `js/nucleo.js` | Piezas comunes: textos, sonido, discos, diálogos |
| `js/hoy.js`, `js/sesion.js`, `js/ejercicios.js`, `js/progreso.js` | Una pantalla cada uno |
| `js/escena.js`, `js/letrero.js`, `js/pila.js` | La figura al tempo, las letras que cargan el peso y la pila de discos |
| `js/cuerpo.js` | El mapa de músculos |
| `js/datos.js` | Copia generada de la rutina; no editar a mano |
| `estilos.css`, `fuentes/` | Apariencia. Las letras son Anybody e Instrument Sans |
| `acceso.html`, `sw.js`, `manifest.webmanifest`, `iconos/` | Portada de entrada, uso sin internet e instalación en el teléfono |
| `cloudflare/` | Lo que publica la web y guarda el registro en línea |
