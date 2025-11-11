import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import fitz  # PyMuPDF
from groq import Groq
import keys  # your file with groq_api_key = "..."

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

# Initialize Groq client
client = Groq(api_key=keys.groq_api_key)


# --- Extract text from PDF ---
def extract_text_from_pdf(pdf_path):
    text = ""
    with fitz.open(pdf_path) as doc:
        for page in doc:
            text += page.get_text("text") + "\n\n"
    return text


# --- Generate Flashcards using Groq ---
def generate_flashcards(notes_text):
    system_prompt = (
        "Take the input notes and create flashcards. "
        "Each line must be in the format 'Question | Answer'. "
        "Do not include the '|' symbol inside the text itself. "
        "Cover all important concepts from the notes."
    )

    chat_completion = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": notes_text},
        ],
        temperature=0.3,
    )

    response_text = chat_completion.choices[0].message.content.strip()

    flashcards = []
    for line in response_text.split("\n"):
        if "|" in line:
            parts = line.split("|", 1)
            question = parts[0].strip()
            answer = parts[1].strip()
            flashcards.append({"question": question, "answer": answer})

    return flashcards


# --- API Endpoint for Upload ---
@app.route("/api/upload", methods=["POST"])
def upload_file():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]

    if file.filename == "":
        return jsonify({"error": "No file selected"}), 400

    file_path = os.path.join(app.config["UPLOAD_FOLDER"], file.filename)
    file.save(file_path)

    try:
        # Extract text from PDF
        text = extract_text_from_pdf(file_path)

        # Generate flashcards
        flashcards = generate_flashcards(text)

        return jsonify({"flashcards": flashcards})

    except Exception as e:
        print("Error:", str(e))
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
