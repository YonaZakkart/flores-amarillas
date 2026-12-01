<h1 align="center">
  <img src="app/icon.svg" width="40" height="40" alt="Girasol" style="vertical-align: middle;">
  Flores Amarillas
</h1>

<p align="center">
  Un jardín interactivo de flores amarillas: planta girasoles, margaritas y amapolas con un toque,
  enciende luciérnagas, cambia entre noche y día y comparte una dedicatoria personalizada.
</p>

<p align="center">
  <a href="https://YonaZakkart.github.io/flores-amarillas/" target="_blank">
    <img src="https://img.shields.io/badge/🌻_Ver_el_jardín-FFD700?style=for-the-badge&logoColor=0f172a&labelColor=facc15" alt="Ver el jardín">
  </a>
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React_19-087EA4?style=for-the-badge&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
</p>

---

## Vista previa

<p align="center">
  <img src="public/img/flowers-night.jpg" alt="Jardín de noche con girasoles, mariposas y luciérnagas" width="49%">
  <img src="public/img/flowers-day.jpg" alt="Jardín de día en tonos dorados" width="49%">
</p>

<p align="center">
  <img src="public/img/flowers-mobile.jpg" alt="Vista móvil del jardín" width="28%">
</p>

---

## Qué puedes hacer

- **Plantar flores** con un clic o toque. El jardín mezcla cinco especies —girasol, cosmos, margarita, amapola y botón de oro— con pétalos, tallos y centros distintos.
- **Cambiar el ambiente** entre noche estrellada y hora dorada. La preferencia se recuerda entre visitas.
- **Ver el jardín cobrar vida**: luciérnagas a la deriva, mariposas SVG que aletean, pétalos que caen, nubes, colinas en dos planos y paralaje suave con el puntero.
- **Escribir una dedicatoria** con el nombre de quien la recibe y compartirla con un enlace. El enlace `?para=Nombre` abre la carta automáticamente y siembra el jardín.
- **Ajustar el jardín**: sonido sintetizado con Web Audio, pantalla completa y atajos de teclado, todo desde el panel de ajustes.
- **Usarlo con teclado o lector de pantalla**: diálogos nativos con foco atrapado, contador `aria-live`, enlaces de salto y respeto por `prefers-reduced-motion`.

## Controles

| Acción | Ratón / pantalla táctil | Teclado |
| --- | --- | --- |
| Plantar una flor | Clic o toque en el jardín | `P` o `Espacio` |
| Llenar con diez flores | Botón **Llenar** | `L` |
| Abrir la dedicatoria | Botón **Dedicatoria** | `D` |
| Limpiar el jardín | Botón **Limpiar** | `C` |
| Cambiar noche / día | Ajustes → Ambiente | `T` |
| Activar o silenciar | Ajustes → Sonido | `S` |
| Cerrar paneles | Clic fuera o botón de cerrar | `Esc` |

## Tecnología

- **Next.js 16** con App Router y `output: "export"` para publicar HTML, CSS y JS estáticos.
- **React 19** y **TypeScript** en modo estricto.
- **CSS puro** organizado por capas: tokens, base, escenario, jardín, interfaz, dedicatoria y temas. Sin frameworks de UI.
- **next/font** con Fraunces (títulos) y Nunito Sans (texto), servidas localmente en el build.
- **Web Audio API** para generar las notas del jardín sin archivos de sonido.
- **SVG** dibujado a mano para las mariposas, los iconos y el escenario.

## Cómo ejecutarlo

Requisitos: **Node.js 18+** y **npm 9+**.

```bash
git clone https://github.com/YonaZakkart/flores-amarillas.git
cd flores-amarillas
npm install
npm run dev
```

Abre <http://localhost:3000> en el navegador.

### Build de producción

```bash
npm run build
```

El resultado estático queda en `out/`. Como el sitio usa `basePath: "/flores-amarillas"` en producción, para probarlo localmente sírvelo desde una carpeta con ese nombre:

```bash
mkdir -p /tmp/preview && cp -r out /tmp/preview/flores-amarillas
cd /tmp/preview && python3 -m http.server 5000
# http://localhost:5000/flores-amarillas/
```

## Estructura

```
app/
├── components/        # Backdrop, flores, mariposas, luciérnagas, pétalos, UI
├── lib/               # catálogo de especies, posicionamiento y motor de audio
├── styles/            # tokens y capas CSS
├── layout.tsx         # fuentes, metadatos y datos estructurados
├── page.tsx           # estado del jardín, atajos y composición
├── manifest.ts        # manifiesto PWA
├── robots.ts          # robots.txt estático
└── sitemap.ts         # sitemap.xml estático
```

## Accesibilidad y rendimiento

- Los diálogos usan `<dialog>` nativo: foco atrapado, cierre con `Esc` y `::backdrop` sin dependencias.
- Todos los controles son botones reales con nombre accesible y foco visible; los atajos se anuncian con `aria-keyshortcuts`.
- El contador del jardín se anuncia con `aria-live="polite"` y el límite de 120 flores evita degradar la animación.
- Con `prefers-reduced-motion` se detienen mariposas, pétalos, luciérnagas, paralaje y transiciones; el panel de ajustes muestra el estado detectado.
- Las imágenes sociales y de vista previa se generan a partir del sitio y se comprimen antes de publicarse.

## Despliegue

El flujo de GitHub Actions [`.github/workflows/nextjs.yml`](.github/workflows/nextjs.yml) compila el sitio y lo publica en GitHub Pages en cada push a `main`. No requiere configuración adicional: el `basePath` ya apunta a `/flores-amarillas`.

---

<p align="center">
  Hecho con cariño y un poco de magia 🌻
  <br>
  <a href="https://github.com/YonaZakkart">YonaZakkart</a>
</p>
