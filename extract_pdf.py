import PyPDF2

# Open and read the PDF
with open('Profile.pdf', 'rb') as pdf_file:
    pdf_reader = PyPDF2.PdfReader(pdf_file)
    
    # Extract text from all pages
    full_text = ""
    for page in pdf_reader.pages:
        full_text += page.extract_text() + "\n"
    
    print(full_text)
