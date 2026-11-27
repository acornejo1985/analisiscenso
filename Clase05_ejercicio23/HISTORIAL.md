# HISTORIAL

## Especificaciones

- **Objetivo**: descargar los dos boletines más recientes del Boletín Oficial y Judicial de la Provincia de Catamarca.
- **Fuente**: https://portal.catamarca.gob.ar/boletin/
- **API consultada**: `https://api-portal.catamarca.gob.ar/api/v1/boletin_oficial/?include=instrumento,organismos&ordering=-fecha&page[number]=1&page_size=21`
- **Salidas esperadas**: dos archivos PDF guardados en `Clase05_ejercicio23`, con los dos registros más recientes ordenados por fecha/publicación.
- **Criterios**: archivos PDF válidos, nombres descriptivos y verificación de tamaño/cabecera.

## Tareas realizadas

- Se navegó al sitio oficial con el navegador de Playwright MCP recién configurado en OpenCode.
- Se identificaron los dos registros más recientes, ambos con fecha 24/11/2026 y número 94:
  - `Boletin_Oficial_N_94.pdf` (BOLETIN OFICIAL Y JUDICIAL, publicado 07:30).
  - `Complemento_N_94.pdf` (Edición Complementaria, publicado 11:55).
- Se descargaron los PDF desde `https://api-portal.catamarca.gob.ar/media/boletin-oficial-uploads/` y se guardaron como:
  - `Boletin_Oficial_N_94_2026-11-24.pdf` (2.511.008 bytes).
  - `Complemento_N_94_2026-11-24.pdf` (1.475.434 bytes).
- **Herramientas usadas**: OpenCode, conector MCP `@playwright/mcp` de Microsoft, API JSON del portal, PowerShell.
- **Verificación**: ambos archivos existen en la carpeta y comienzan con `%PDF-`.

## Pendientes / temas a resolver

- Ninguno por ahora. Si se desea, se puede extraer el texto de los PDF o convertirlos a Word en un ejercicio posterior.
