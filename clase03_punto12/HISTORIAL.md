# HISTORIAL - clase03_punto12

## Especificaciones
- **Objetivo**: Generar notas individuales de socios en archivos separados.
- **Entrada**: Datos de socios usados en el ejercicio de combinación de correspondencia (1000 socios).
- **Salida esperada**: 1000 archivos `.docx` individuales.
- **Criterios**: Formato `NNN - NOMBRE DEL SOCIO.docx`, número con ceros a la izquierda, campos reemplazados, sin placeholders pendientes.

## Tareas realizadas
- Se creó la carpeta `clase03_punto12/`.
- Se generaron 1000 archivos `.docx` individuales con `python-docx`/`openpyxl`.
- **Formato**: `001 - ABREGU ELISA ZARA.docx` ... `1000 - ZOLORZANO FRANCISCA ROSA.docx`.
- **Verificación**: 1000 archivos, sin placeholders pendientes.

## Pendientes / temas a resolver
- Confirmar si se requiere incluir fecha, firma u otros campos adicionales en futuras versiones de las notas.