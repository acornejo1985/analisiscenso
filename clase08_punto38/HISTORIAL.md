# HISTORIAL — Clase 08 / Punto 38: Tablero Censo 2022

## Especificaciones
- **Objetivo:** armar una página web con gráficos y tableros (dashboard) que muestren los datos del Censo 2022.
- **Entrada:** `C:\Users\acornejo\Downloads\datos_censo_2022.xlsx` (planilla INDEC, Censo Nacional de Población, Hogares y Viviendas 2022, resultados definitivos).
- **Salida esperada:** página web interactiva con visualizaciones y tableros; publicación en Vercel.
- **Criterios:** conservar el archivo original, mostrar los datos de la planilla de forma clara, incluir distintos tipos de gráficos/tableros.

## Tareas realizadas
- Se inspeccionó la planilla `datos_censo_2022.xlsx` (13 hojas: Inicio, Totales, Provincias, Cocina, Servicios, Catamarca vs país, Densidad e internet, Censos 1869-2022, Mayores de 65, Salud y sexo, Educación, Nivel educativo, Edades, Deptos Catamarca).
- Se extrajo la información a `data.json` / `data.js` con un script Python (`openpyxl`) para usarla en la web.
- Se construyó un dashboard estático (HTML/CSS/JS) con Chart.js (CDN):
  - **KPIs animados:** población y hogares (Argentina/Catamarca).
  - **Velocímetro:** % hogares con agua de red (AR vs. Catamarca).
  - **Barras de progreso:** comparación de servicios básicos AR vs. Catamarca.
  - **Barras horizontales:** población por provincia (ordenable por población/crecimiento/densidad).
  - **Burbujas:** superficie vs. densidad (tamaño = población).
  - **Barras:** crecimiento intercensal 2010-2022 por provincia.
  - **Tabla interactiva:** datos por provincia con búsqueda y orden por columna.
  - **Barras apiladas:** combustible para cocinar por provincia (%).
  - **Mapa de calor:** cobertura de servicios por provincia.
  - **Radar:** Catamarca vs. Argentina (indicadores de hogar/salud).
  - **Dispersión:** densidad vs. % hogares con internet (opción incluir/excluir CABA).
  - **Línea/área:** evolución población 1869-2022.
  - **Líneas:** % población 65+ (Argentina vs. Catamarca).
  - **Pirámide poblacional:** edad y sexo (Argentina, 2022).
  - **Donas:** cobertura de salud y composición por sexo.
  - **Embudo:** recorrido educativo.
  - **Barras apiladas:** nivel educativo completo/incompleto.
  - **Barras + tabla visual:** departamentos de Catamarca (población y variación 2010-2022).
- Se copió el Excel original a la carpeta del ejercicio.
- Se publicó en Vercel (deploy temporal anónimo).

## Archivos generados
- `index.html` — estructura del tablero.
- `styles.css` — estilos/responsivo.
- `app.js` — lógica de gráficos y tablas.
- `data.js` / `data.json` — datos extraídos de la planilla.
- `datos_censo_2022.xlsx` — copia del archivo fuente.
- `HISTORIAL.md` — este registro.

## Publicación
- **URL (temporal, versión moderna + textos corregidos):** https://brisk-zinc-vsxl4b6.tmp.now
- **Estado:** READY (deploy anónimo de Vercel, expira en ~60 minutos).
- **Claim URL (para conservarlo en una cuenta Vercel):** https://vercel.com/claim-deployment?code=c0b024f5-e0ff-4bc7-9a29-3712c6cb8b03
- **Deploys anteriores (reemplazados):** https://quick-emerald-u46iekh.tmp.now , https://zippy-iodine-eyqetqj.tmp.now

## Actualización de diseño
- (ver también corrección de codificación abajo)
- Se modernizó la paleta visual a tonos índigo/violeta/cian/rosa (más modernos) en lugar de la paleta verde anterior.
- Se actualizaron hero, badges, tarjetas KPI (acento superior), controles, tabla, mapa de calor, velocímetro, barras de progreso y colores de gráficos (Chart.js) para mantener coherencia.
- Se redesplegó la versión actualizada en Vercel (deploy temporal anónimo).



## Corrección de codificación (textos)
- Se detectó mojibake (caracteres con acentos mal codificados) en `index.html` y `app.js`.
- Se corrigieron los textos (acentos, ñ, símbolos ·/²) y se verificó que no queden secuencias dañadas en `index.html`, `app.js` ni `data.js`.
- Se redesplegó la versión corregida en Vercel.
## Pendientes / temas a resolver
- El deploy es **temporal** (anónimo). Para dejarlo permanente, iniciar sesión en Vercel (`vercel login`) y reclamar el deployment con el enlace de claim, o redesplegar desde una cuenta.
- Si se quiere, agregar filtros globales (por provincia/región) o exportación de gráficos.
- Validar visualmente en móvil/navegadores los gráficos más densos (tabla de provincias y barras apiladas).
- Si la planilla se actualiza, regenerar `data.json`/`data.js` y redesplegar.
