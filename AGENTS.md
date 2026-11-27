# AGENTS.md

## Contexto del repositorio

Esta carpeta es el espacio de trabajo del curso/taller de **IA Generativa** (`C:\Users\acornejo\Desktop\IAGenerativa`). Contiene ejercicios organizados por clase y punto, materiales de práctica y registros de lo realizado.

Es un repositorio Git (inicializado con `git init` el 2026-11-27). Identidad local: `user.name=acornejo1985`, `user.email=cpncornejo@gmail.com`. Commit inicial realizado el 2026-11-27 con todos los materiales del curso y estas convenciones.

## Estructura actual

- `abrir_opencode.bat`: abre OpenCode en esta carpeta.
- `Registro_clase03.txt` / `Registro_clase03.docx`: registro de actividades realizadas en la Clase 03.
- `clase02_punto04/`, `clase02_punto05/`, `clase02_punto06/`: conjuntos de materiales de práctica (PDF, DOCX, TXT, XLS, imágenes, ZIP). En el estado actual contienen archivos equivalentes.
- `Clase03_punto09/`: conversión de PDF a Word.
  - Entrada/salida observada: `legislacion_leyes_decretos_2014_ley5378.pdf` -> `.docx`.
- `Clase03_punto10/`: extracción y normalización de datos de socios.
  - `SociosInscriptos_PorLineas.rar` -> `.txt` -> `SociosInscriptos_PorLineas.xlsx`.
- `clase03_punto11/`: combinación de correspondencia.
  - Plantilla: `Nota Socio.docx`
  - Datos: `SociosInscriptos_PorLineas.xlsx`
  - Salida: `NotasSocio_Combinadas.docx` (1000 notas personalizadas).
- `clase03_punto12/`: notas individuales por socio.
  - 1000 archivos `.docx` con formato `NNN - NOMBRE DEL SOCIO.docx`.
- `Clase03_punto13/`: filtrado de personas y generación de requerimientos de documentación.
  - Datos: `PersonasEjercicio19.xlsx`
  - Salida: `Notas Documentacion/` con documentos `NNN - APELLIDO NOMBRES - Requerimiento de documentacion.docx`.

## Cómo trabajamos en el curso

- **Trabajar dentro de esta carpeta** y crear subcarpetas por ejercicio cuando falten (por ejemplo `Clase03_puntoNN`).
- **Conservar los archivos originales** (PDF, RAR, XLSX, plantillas DOCX, etc.); generar salidas nuevas en la carpeta del ejercicio correspondiente.
- **Automatizar tareas repetitivas con Python** cuando sea práctico, especialmente para archivos Office y PDF.
- **Librerías usadas/comprobadas**:
  - `openpyxl`: lectura/generación de Excel.
  - `python-docx`: lectura/generación/modificación de Word.
  - `pdf2docx` / `PyMuPDF`: conversión de PDF a Word.
- **En Windows**, preferir herramientas disponibles del sistema cuando alcancen (por ejemplo `tar.exe` para extraer `.rar`, según lo registrado).
- **Verificar resultados** después de generar archivos: cantidad de registros, páginas/párrafos/tablas, placeholders reemplazados, nombres de archivo y formato.
- **Respetar formato y datos**: mantener estilos de plantillas, orden solicitado, encabezados/filtros cuando corresponda y nombres claros en los archivos de salida.
- **Documentar cambios relevantes**: si se completa un ejercicio o proceso importante, dejar un registro claro (como `Registro_clase03.txt`) con entradas, salidas, herramientas y observaciones.
- **Mantener un `HISTORIAL.md` en cada carpeta de trabajo** del ejercicio/proyecto. Debe incluir, como mínimo:
  - **Especificaciones**: objetivo, entradas, salidas esperadas y criterios.
  - **Tareas realizadas**: qué se hizo, herramientas usadas y archivos generados.
  - **Pendientes / temas a resolver**: dudas, validaciones faltantes, mejoras o próximos pasos.

## Instrucciones de Git en lenguaje natural

Siempre se aplican sobre el repositorio Git de **esta carpeta** (`C:\Users\acornejo\Desktop\IAGenerativa`), sin cambiar de directorio:

- **«subí los cambios»**: revisar `git status` / `git diff`, agregar los archivos correspondientes, hacer **commit** con un mensaje que explique qué cambió (evitar mensajes genéricos como `update`) y después hacer **push**.
- **«bajá los cambios»**: hacer solamente `git pull`.
- **«guardá una versión»**: hacer solamente el **commit** (con mensaje descriptivo), sin push.

Si no hay un `remote` configurado o el `push` / `pull` falla, informar el problema en lugar de inventar una URL remota.

## Convenciones útiles para agentes

- Antes de modificar o borrar archivos, revisar el contenido de la carpeta: puede haber trabajo del usuario o entregables del curso.
- No asumir que los archivos generados pueden sobrescribirse sin necesidad; confirmar si hay ambigüedad.
- Para tareas masivas (mail merge, notas individuales, Excel), usar scripts Python reproducibles y validar una muestra además del total.
- Mantener nombres de salida descriptivos y consistentes con la numeración/identidad de los datos.
- Tener en cuenta que la capitalización de carpetas puede variar (`clase02_punto...`, `Clase03_punto...`); usar rutas exactas existentes.