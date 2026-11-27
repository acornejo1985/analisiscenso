"""Genera una imagen de prueba con texto en español para verificar el OCR local."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

salida = Path(__file__).with_name("prueba_ocr_espanol.png")
font_path = r"C:\Windows\Fonts\arial.ttf"
bold_path = r"C:\Windows\Fonts\arialbd.ttf"

img = Image.new("RGB", (1300, 380), "white")
d = ImageDraw.Draw(img)
titulo = ImageFont.truetype(bold_path, 44)
cuerpo = ImageFont.truetype(font_path, 34)

d.text((60, 45), "PRUEBA DE OCR EN ESPAÑOL", font=titulo, fill="black")
d.text((60, 135), "Inteligencia fiscal y administración pública", font=cuerpo, fill="black")
d.text((60, 205), "Año 2026: ñandú, acción, información, pingüino", font=cuerpo, fill="black")
d.text((60, 275), "El informe es correcto y comprobable.", font=cuerpo, fill="black")
img.save(salida)
print(salida)
