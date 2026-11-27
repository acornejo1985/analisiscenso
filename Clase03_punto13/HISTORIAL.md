# HISTORIAL - Clase03_punto13

## Especificaciones
- **Objetivo**: Filtrar personas del Excel y generar notas individuales de requerimiento de documentación.
- **Entrada**: `PersonasEjercicio19.xlsx` (2000 registros, 22 columnas; copiado desde Descargas).
- **Filtro**: `Presento DNI = NO` y `Tiene Vehiculo = NO`.
- **Salida esperada**: Notas individuales en `Notas Documentacion/` con formato `NNN - APELLIDO NOMBRES - Requerimiento de documentacion.docx`.
- **Criterios**: Incluir datos completos de la persona, documentación pendiente según caso, plazo de 10 días hábiles, firma, y aclaración sobre título/póliza cuando no registra vehículo.

## Tareas realizadas
- Se creó la carpeta `Clase03_punto13/` y se copió `PersonasEjercicio19.xlsx`.
- Se identificaron 58 personas que cumplen el filtro.
- Se generaron 58 notas individuales en `Notas Documentacion/` con `python-docx`/`openpyxl`.
- **Contenido de cada nota**:
  - Título `REQUERIMIENTO DE DOCUMENTACIÓN` y fecha `25/11/2026`.
  - Destinatario con nombre, DNI, número de socio y localidad.
  - Párrafo indicando no presentación de DNI y no registro de vehículo.
  - Tabla con 22 datos completos (23 filas con encabezado), estado y fechas de entrega.
  - Lista de documentación pendiente: DNI siempre; según caso partida de nacimiento, CUIL, domicilio, apto médico y foto carnet.
  - Exigencia de presentación en 10 días hábiles.
  - Aclaración: título automotor y póliza de seguro no exigidos por no registrar vehículo.
  - Firma: `El profe Daniel`.
- **Detalle técnico**: la plantilla no tenía estilos `Table Grid` ni `List Bullet`; bordes de tabla se agregaron con XML (`w:tblBorders`) y pendientes con guiones.
- Se dejó intacto `Nuevo Documento de Microsoft Word.docx`.

## Pendientes / temas a resolver
- Validar visualmente una muestra de notas generadas en Word.
- Confirmar si la fecha del documento debe parametrizarse en futuras ejecuciones.