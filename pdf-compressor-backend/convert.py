import sys
from pdf2docx import Converter

# Ensure correct command-line usage
if len(sys.argv) != 3:
    print("Usage: python convert.py <input.pdf> <output.docx>")
    sys.exit(1)

input_pdf = sys.argv[1]
output_docx = sys.argv[2]

try:
    # Convert PDF to Word
    cv = Converter(input_pdf)
    cv.convert(output_docx, start=0, end=None)
    cv.close()
    print(f"Converted {input_pdf} -> {output_docx}")  # Use ASCII arrow to avoid encoding issue
except Exception as e:
    print("Error during conversion:", e)
    sys.exit(1)
