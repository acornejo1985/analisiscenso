# HISTORIAL — TP01: Saludos de fin de año

## Especificaciones

- **Objetivo**: generar un saludo personalizado de Navidad y Año Nuevo para cada cliente de `MejoresClientesEmpresa.xlsx`, con un PDF por cliente y un `.rar` con 10 PDF elegidos al azar, según `TP01_Enunciado.pdf`.
- **Entradas**:
  - `MejoresClientesEmpresa.xlsx` (hoja `Hoja1`, columna B `NOMBRE CLIENTE`, filas 3 a 502 = 500 clientes).
  - Datos del alumno indicados por el usuario: `ARI YAEL CORNEJO`, `DNI 32027010`, `Gerente de la empresa`.
- **Salidas esperadas**: 500 PDF, uno por cliente, con nombre del cliente y firma del alumno; un archivo `TP01_ApellidoYNombre.rar` con 10 de esos PDF.
- **Criterios**:
  - Piedra fundamental: el saludo debe ser personal y llevar el nombre del cliente.
  - El saludo debe cerrar con apellido y nombre del alumno y su DNI.
  - Un PDF distinto por cliente (500 clientes = 500 PDF).
  - Los 10 PDF del `.rar` deben elegirse al azar y ser distintos.

## Tareas realizadas

- Se creó el script reproducible `generar_saludos.py`.
- Se normalizaron los nombres (espacios sobrantes y mayúsculas de cortesía; se conservaron `ñ` y acentos).
- Se generaron 500 PDF en `Saludos/` con el patrón `NNN - APELLIDO NOMBRE.pdf`. La numeración evita el choque del único nombre repetido (`SORIA MARIA DEL VALLE`, 2 veces).
- Cada PDF incluye: encabezado «FELIZ NAVIDAD Y FELIZ AÑO NUEVO», saludo dirigido al cliente, agradecimiento, deseo de Navidad/Año Nuevo y cierre:
  `ARI YAEL CORNEJO / DNI 32027010 / Gerente de la empresa`.
- A pedido del usuario, toda la tipografía del saludo pasó a cursiva (`Helvetica-Oblique` y `Helvetica-BoldOblique`) y el texto se reescribió con un tono más cálido («familia de clientes», «abrazos compartidos», «un poquito parte de su día a día»).
- Se verificaron los 500 PDF extrayendo el texto con PyMuPDF: en cada uno están el nombre del cliente, el alumno, el DNI, el cargo y «Feliz Navidad». También se confirmó el uso de las fuentes oblicuas.
- Se eligieron 10 PDF al azar con `random.Random(20261126)` (semilla documentada) y se creó `TP01_CornejoAriYael.rar` con WinRAR (`Rar.exe a -ep`). El listado y la lista de archivos quedaron en `Saludos/seleccion_10.txt`.
- Se validó el RAR con `Rar.exe t`: **All OK**, 10 archivos, sin rutas internas.

## Archivos generados

- `generar_saludos.py`
- `Saludos/` — 500 PDF (≈1,2 MB en total).
- `Saludos/seleccion_10.txt`
- `TP01_CornejoAriYael.rar` — 10 PDF (16,2 KB).

## Pendientes / temas a resolver

- Revisar el nuevo tono cálido y la cursiva; si se quiere otro estilo (más formal, más breve, otra frase), editar `generar_saludos.py` y volver a ejecutar.
- Confirmar el nombre del `.rar`: se usó `TP01_CornejoAriYael.rar` a partir de los datos escritos por el usuario (`ARI YAEL CORNEJO`). Si el nombre inscripto en el curso es `Ariel`, hay que renombrarlo.
- Enviar manualmente el `.rar` a `ingdmaldonado@gmail.com` con asunto `TP 01 - IA GENERATIVA`, desde la casilla de inscripción (plazo: jueves 26/11 a las 23:59).
