# HISTORIAL - Clase03_punto10

## Especificaciones
- **Objetivo**: Extraer un archivo RAR de socios y generar un Excel normalizado.
- **Entradas**: `SociosInscriptos_PorLineas.rar` (copiado desde Descargas).
- **Salidas esperadas**: `SociosInscriptos_PorLineas.txt`, `SociosInscriptos_PorLineas.xlsx`.
- **Criterios**: Un socio por fila, numeración, orden alfabético ignorando tildes/ñ, encabezado con filtro y primera fila fija.

## Tareas realizadas
- Se copió `SociosInscriptos_PorLineas.rar` desde `C:\Users\acornejo\Downloads` a la carpeta.
- Se extrajo con `tar.exe` de Windows.
- **Archivo obtenido**: `SociosInscriptos_PorLineas.txt` (23.313 bytes, 100 líneas, 10 nombres por línea).
- Se creó `SociosInscriptos_PorLineas.xlsx` con `openpyxl`.
- Se separaron 1000 nombres, una fila por socio, columnas `N°` (1-1000) y `Socio`.
- Se ordenó alfabéticamente ignorando tildes y eñes; se agregó encabezado con filtro y primera fila fija.

## Pendientes / temas a resolver
- **Observación**: `SORIA MARIA DEL VALLE` aparece dos veces en el archivo original; se mantuvieron las 1000 filas para respetar todos los socios. Confirmar si se desea deduplicar en una versión futura.