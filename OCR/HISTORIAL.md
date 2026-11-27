# OCR local en español — Tesseract

## Especificaciones

- **Objetivo:** disponer en esta PC de un programa de reconocimiento óptico de caracteres que lea imágenes en español y funcione sin enviar las imágenes a internet.
- **Entradas:** imágenes (PNG, JPG, BMP, TIFF, PDF de una página).
- **Salidas:** texto extraído en archivo `.txt` o por pantalla.
- **Criterios:** ejecución 100 % local, idioma `spa` disponible, prueba con imagen en español con tildes y `ñ`, sin uso de servicios en la nube.

## Tareas realizadas

| Paso | Detalle |
|---|---|
| Instalación | `winget install --id tesseract-ocr.tesseract` → Tesseract **5.5.3.20260724**, instalado en `C:\Program Files\Tesseract-OCR`. Licencia Apache-2.0. |
| Idiomas | El instalador trajo `eng` y `osd`. Se descargó `spa.traineddata` (18.256.019 bytes) desde el repositorio oficial `tesseract-ocr/tessdata`. |
| Ubicación de modelos | `C:\Users\acornejo\AppData\Local\OCR\tessdata` (`eng`, `osd`, `spa`). No se pudo escribir en `Program Files` por permisos, por eso se usa esta carpeta del usuario. |
| Configuración | Variable de entorno de usuario `TESSDATA_PREFIX=C:\Users\acornejo\AppData\Local\OCR\tessdata` y `C:\Program Files\Tesseract-OCR` agregado al `PATH` del usuario (aplica en terminales nuevas). |
| Verificación | `tesseract --list-langs` → `eng`, `osd`, `spa`. |
| Prueba 1 (controlada) | `prueba_ocr_espanol.png` generada con PIL → `prueba_ocr_resultado.txt`. Reconoció correctamente: "PRUEBA DE OCR EN ESPAÑOL", "Inteligencia fiscal y administración pública", "Año 2026: ñandú, acción, información, pingüino", "El informe es correcto y comprobable." |
| Prueba 2 (real) | Captura `alicuota convenio.PNG` (Desktop\ARI CORNEJO\inscripciones por mail) → texto "Tratamientos Especiales … Compra - Venta de activos digitales …", correcto. |

## Uso

En una terminal **nueva** (para que tome el `PATH`):

```powershell
# Escribir el resultado en un archivo de texto
tesseract "C:\ruta\imagen.png" "C:\ruta\resultado" -l spa

# Mostrar el texto por pantalla
tesseract "C:\ruta\imagen.png" stdout -l spa

# Si el texto está en columnas o es una captura pequeña
tesseract "C:\ruta\imagen.png" stdout -l spa --psm 6
```

Si se usa una terminal ya abierta antes de la instalación:

```powershell
$env:TESSDATA_PREFIX = [Environment]::GetEnvironmentVariable('TESSDATA_PREFIX','User')
& 'C:\Program Files\Tesseract-OCR\tesseract.exe' "C:\ruta\imagen.png" stdout -l spa
```

## Privacidad

El reconocimiento se ejecuta íntegramente en la PC. Internet se usó **sólo** para descargar el instalador y el modelo de idioma; ninguna imagen se envía a servidores externos. Tesseract no tiene funcionalidad de red para OCR.

## Pendientes / temas a resolver

- Ninguno para el uso básico.
- Opcional: instalar una interfaz gráfica (por ejemplo `gImageReader`, también local) si se prefiere usar botones en lugar de comandos.
- Para documentos escaneados de baja calidad conviene preprocesar la imagen (escala de grises, umbral, 300 dpi) para mejorar el reconocimiento.
