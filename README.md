# 24 Días Contigo — Calendario de Adviento 3D

Calendario de Adviento 3D interactivo, romántico y 100% responsive construido con **React**, **TypeScript**, **@react-three/fiber** y **@react-three/drei**.

## Características

- **Escena 3D invernal interactiva**: Cabaña alpina iluminada con humo animado en la chimenea, árbol navideño con luces titilantes y estrella giratoria, base estilo caja musical nevada, nieve cayendo suavemente y **24 cajitas numeradas (1–24)** distribuidas en dos anillos alrededor.
- **Animación y brillo dorado**: Cada cajita responde al hover con elevación y resaltado, abre suavemente su tapa con bisagra al tocarla y conserva un brillo dorado distintivo en el 3D una vez abierta (persistido en `localStorage`).
- **Modo Real y Modo Vista Previa**: Interruptor discreto en la esquina superior derecha para alternar entre el desbloqueo por fecha de diciembre (`Modo Real`) y `Modo Vista Previa` para probar todos los días al instante.
- **Tarjetas glassmorphism editoriales**: Tipografía cálida (`Cormorant Garamond` + `Montserrat`), destellos dorados al abrir, soporte de fotos opcionales, cupones canjeables persistentes y cuenta regresiva cariñosa para los días bloqueados.
- **Música ambiental navideña**: Cajita musical integrada con Web Audio API (sin archivos externos requeridos) y botón de silenciar/reproducir.
- **100% responsive y accesible**: `OrbitControls` suaves para mouse y gestos táctiles, más un panel rápido `Días 1–24` para navegar por teclado o celular.

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Cómo personalizar los 24 días

Edita [src/data/adventData.ts](src/data/adventData.ts):

- Cambia `recipientName`, `senderName`, `calendarTitle` y `calendarSubtitle` en `ADVENT_CONFIG`.
- Edita cualquiera de los 24 objetos en `ADVENT_DAYS` (`title`, `subtitle`, `message`, `type`: `'Cupón' | 'Recuerdo' | 'Cita' | 'Carta'`, `accentColor`, y `photoUrl` opcional colocando tus imágenes en `public/fotos/`).
- Si deseas usar tu propia canción navideña en MP3, guárdala en `public/music/navidad.mp3` y asigna `customMusicUrl: "/music/navidad.mp3"` en `ADVENT_CONFIG`.
