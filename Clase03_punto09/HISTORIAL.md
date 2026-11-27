# HISTORIAL - Clase03_punto09

## Especificaciones
- **Objetivo**: Convertir un PDF de legislación a formato Word.
- **Entrada**: `legislacion_leyes_decretos_2014_ley5378.pdf`.
- **Salida esperada**: Archivo `.docx` con contenido convertido, conservando el PDF original.
- **Criterios**: Verificar páginas, párrafos, tablas y conservación de caracteres (acentos, `°`).

## Tareas realizadas
- Se verificó la disponibilidad de librerías Python; `openpyxl` y `python-docx` ya estaban instaladas.
- Se instaló `pdf2docx 0.5.13` y dependencias (PyMuPDF, opencv-python-headless, numpy, onnxruntime, fire, fonttools, etc.).
- Se convirtió el PDF a Word con `pdf2docx`.
- **Archivo generado**: `legislacion_leyes_decretos_2014_ley5378.docx`.
- **Verificación**: 27 páginas, 369 párrafos, 60 tablas; acentos y signo `°` conservados correctamente. PDF original intacto.

## Pendientes / temas a resolver
- Revisar visualmente el DOCX si se requiere fidelidad total de maquetación frente al PDF original.