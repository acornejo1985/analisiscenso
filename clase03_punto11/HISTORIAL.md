# HISTORIAL - clase03_punto11

## Especificaciones
- **Objetivo**: Realizar combinación de correspondencia para generar notas personalizadas de socios.
- **Entradas**:
  - `Nota Socio.docx` (plantilla con campos `Nro. Socio` y `Nombre de Socio`).
  - `SociosInscriptos_PorLineas.xlsx` (1000 socios; encabezados `N° SOCIO` y `Nombre Socio`).
- **Salida esperada**: Documento Word con notas personalizadas.
- **Criterios**: 1000 notas, una por página, sin placeholders pendientes, conservando formato de plantilla.

## Tareas realizadas
- Se realizó combinación de correspondencia con `python-docx` y `openpyxl`.
- **Archivo generado**: `NotasSocio_Combinadas.docx`.
- **Resultado**: 1000 notas personalizadas, 999 saltos de página, 8000 párrafos en total, ningún placeholder sin rellenar.
- Se quitaron comillas tipográficas que envolvían los campos de la plantilla.
- Se conservaron texto, estilos y formato de página de la plantilla.

## Pendientes / temas a resolver
- Validar visualmente una muestra de notas en Word para confirmar formato final en distintos visores/versiones.