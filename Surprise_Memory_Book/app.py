
from pathlib import Path
from flask import Flask, render_template

app = Flask(__name__)

BASE_DIR = Path(__file__).resolve().parent
PHOTO_DIR = BASE_DIR / "static" / "photos"

@app.route("/")
def home():
    photos = sorted(
        [
            photo.name
            for photo in PHOTO_DIR.iterdir()
            if photo.suffix.lower() in
            {".jpg", ".jpeg", ".png", ".webp"}
        ]
    ) if PHOTO_DIR.exists() else []

    return render_template("index.html", photos=photos)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
