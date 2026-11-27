"""Genera un saludo PDF por cliente y un RAR con 10 saludos elegidos al azar.

Entrada: MejoresClientesEmpresa.xlsx (columna B, desde la fila 3).
Salidas: Saludos/NNN - APELLIDO NOMBRE.pdf y TP01_CornejoAriYael.rar
"""

from pathlib import Path
import random
import re
import subprocess

import openpyxl
import pymupdf
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen import canvas

BASE = Path(__file__).resolve().parent
EXCEL = BASE / "MejoresClientesEmpresa.xlsx"
OUT = BASE / "Saludos"
RAR = BASE / "TP01_CornejoAriYael.rar"
LISTA = OUT / "seleccion_10.txt"

ALUMNO = "ARI YAEL CORNEJO"
DNI = "32027010"
CARGO = "Gerente de la empresa"
SEED = 20261126
RAR_EXE = r"C:\Program Files\WinRAR\Rar.exe"
FUENTE = "Helvetica-Oblique"
FUENTE_NEGRITA = "Helvetica-BoldOblique"

PARTICULAS = {"de", "del", "la", "las", "los", "y"}


def nombre_legible(raw: str) -> str:
    """Normaliza espacios y aplica mayúsculas de cortesía al nombre de la planilla."""
    texto = re.sub(r"\s+", " ", str(raw)).strip()
    palabras = []
    for i, palabra in enumerate(texto.split(" ")):
        baja = palabra.lower()
        if i > 0 and baja in PARTICULAS:
            palabras.append(baja)
        else:
            palabras.append(palabra.capitalize())
    return " ".join(palabras)


def nombre_archivo(cliente: str) -> str:
    seguro = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "", cliente)
    return re.sub(r"\s+", " ", seguro).strip()


def dibujar_pdf(destino: Path, cliente: str) -> None:
    ancho, alto = A4
    c = canvas.Canvas(str(destino), pagesize=A4)
    c.setTitle(f"Saludo navideño - {cliente}")
    c.setAuthor(ALUMNO)
    c.setSubject("Saludo de Navidad y Año Nuevo")

    verde = colors.HexColor("#1B5E20")
    gris = colors.HexColor("#444444")

    c.setFillColor(verde)
    c.setFont(FUENTE_NEGRITA, 17)
    c.drawCentredString(ancho / 2, alto - 58, "FELIZ NAVIDAD Y FELIZ AÑO NUEVO")
    c.setStrokeColor(verde)
    c.setLineWidth(1)
    c.line(60, alto - 72, ancho - 60, alto - 72)

    parrafos = [
        f"Estimado/a {cliente}:",
        "",
        "En este momento tan especial del año queremos detenernos un instante para decirle "
        "algo simple y sincero: nos alegra de verdad que usted sea parte de nuestra familia de clientes.",
        "Cada visita, cada mensaje y cada confianza que nos dio durante este año hicieron que "
        "nuestro trabajo tenga mucho más sentido. Gracias por elegirnos, por acompañarnos y por "
        "permitirnos ser un poquito parte de su día a día.",
        "Deseamos que esta Navidad le traiga alegría, abrazos compartidos y esa paz que solo "
        "se siente en casa. Que el Año Nuevo llegue con salud, ilusiones renovadas y cosas "
        "bonitas por venir para usted y los suyos.",
        "",
        "Con todo nuestro cariño y gratitud,",
    ]

    lineas = []
    for parrafo in parrafos:
        if parrafo:
            lineas.extend(simpleSplit(parrafo, FUENTE, 11, ancho - 120))
        else:
            lineas.append("")

    y = alto - 105
    c.setFillColor(gris)
    for linea in lineas:
        if linea:
            c.setFont(FUENTE, 11)
            c.drawString(60, y, linea)
        y -= 16

    y -= 12
    c.setFillColor(colors.black)
    for texto, negrita in ((ALUMNO, True), (f"DNI {DNI}", False), (CARGO, False)):
        c.setFont(FUENTE_NEGRITA if negrita else FUENTE, 11)
        c.drawString(60, y, texto)
        y -= 15

    c.showPage()
    c.save()


def clientes_desde_excel() -> list[str]:
    libro = openpyxl.load_workbook(EXCEL, data_only=True)
    hoja = libro.active
    clientes = []
    for fila in hoja.iter_rows(min_row=3, values_only=True):
        valor = fila[1] if len(fila) > 1 else None
        if valor is None or not str(valor).strip():
            continue
        clientes.append(nombre_legible(str(valor)))
    return clientes


def verificar(pdfs: list[Path], clientes: list[str]) -> None:
    if len(pdfs) != 500:
        raise RuntimeError(f"Se esperaban 500 PDF, se generaron {len(pdfs)}")
    for pdf, cliente in zip(pdfs, clientes):
        with pymupdf.open(pdf) as doc:
            texto = "".join(pagina.get_text() for pagina in doc)
        texto = re.sub(r"\s+", " ", texto)
        for dato in (cliente, ALUMNO, f"DNI {DNI}", CARGO, "Feliz Navidad"):
            if dato.lower() not in texto.lower():
                raise RuntimeError(f"Falta «{dato}» en {pdf.name}")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    clientes = clientes_desde_excel()
    print(f"Clientes leídos: {len(clientes)}")

    pdfs = []
    for numero, cliente in enumerate(clientes, start=1):
        nombre = f"{numero:03d} - {nombre_archivo(cliente)}.pdf"
        destino = OUT / nombre
        dibujar_pdf(destino, cliente)
        pdfs.append(destino)

    verificar(pdfs, clientes)
    print(f"PDF verificados: {len(pdfs)}")

    seleccionados = random.Random(SEED).sample(pdfs, 10)
    LISTA.write_text(
        "Selección al azar (seed=%s)\n" % SEED
        + "\n".join(p.name for p in seleccionados)
        + "\n",
        encoding="utf-8",
    )

    if RAR.exists():
        RAR.unlink()
    comando = [RAR_EXE, "a", "-ep", "-y", str(RAR)] + [p.name for p in seleccionados]
    resultado = subprocess.run(
        comando, cwd=str(OUT), capture_output=True, text=True, encoding="utf-8", errors="replace"
    )
    if resultado.returncode != 0:
        raise RuntimeError(f"Falló la creación del RAR:\n{resultado.stdout}\n{resultado.stderr}")
    print(f"RAR creado: {RAR}")
    print("Seleccionados:\n" + "\n".join("  " + p.name for p in seleccionados))


if __name__ == "__main__":
    main()
