# Desmulta

**Rompe la multa que no toca.** App móvil para recurrir multas de tráfico y municipales en España.

![Icono de Desmulta](icons/icon-192.png)

## Qué hace

- **Asistente paso a paso**: una pregunta por pantalla (quién pone la multa, qué carta te ha llegado, por qué te multan, fechas, importe).
- **Plazos calculados**: 20 días naturales para alegar o pagar con el 50 %, un mes para el recurso de reposición, dos meses para el contencioso. Salta sábados, domingos y festivos nacionales.
- **Detecta motivos solo**: prescripción (3 o 6 meses), caducidad (un año) y margen de error del radar.
- **Escrito listo**: alegaciones, recurso de reposición o identificación del conductor, con los artículos de la Ley de Tráfico y la Ley 39/2015, y los huecos por rellenar resaltados.
- **Accesos a la sede de la DGT**: presentar, pagar, identificar al conductor, Tablón Edictal, DEV y puntos (copia el escrito o el expediente al tocar).
- **Mis multas**: guarda tus multas con la cuenta atrás de cada plazo.
- **Foto de la carta**: la lee y rellena los datos. Solo funciona abierta dentro de Claude; fuera de Claude esa opción se oculta y el resto de la app funciona igual.

Todo se guarda en el propio dispositivo (localStorage). No hay servidor ni cuentas.

## Archivos

| Archivo | Para qué |
|---|---|
| `index.html` | La app completa (HTML, CSS y JS en un solo archivo) |
| `manifest.webmanifest` | Para instalarla como app desde el navegador |
| `icons/` | Icono en SVG y PNG (192, 512 y 512 adaptable para Android) |

## Publicarla gratis con GitHub Pages

1. En el repositorio: **Settings → Pages**.
2. En *Source*, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
3. Guarda. En un par de minutos estará en `https://n23gr045.github.io/Desmulta/`.
4. Ábrela en el móvil con Chrome y pulsa **Añadir a pantalla de inicio**.

## Aviso

Desmulta es una app independiente: no pertenece a la DGT ni a ningún organismo público. La información es orientativa, con la normativa vigente a diciembre de 2026, y no sustituye a un abogado.
