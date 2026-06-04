import PyPDF2

# Open and read the PDF
with open('Profile.pdf', 'rb') as pdf_file:
    pdf_reader = PyPDF2.PdfReader(pdf_file)

    # Extract text from all pages
    full_text = ""
    for page in pdf_reader.pages:
        full_text += (page.extract_text() or "") + "\n"

    # Output to console
    print(full_text)

    # Also save to a file for downstream parsing
    with open('profile_extracted.txt', 'w', encoding='utf-8') as out_file:
        out_file.write(full_text)
