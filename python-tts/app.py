from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os
from TTS.api import TTS
from pyngrok import ngrok
import torch
from torch.serialization import add_safe_globals
from TTS.tts.configs.xtts_config import XttsConfig
from TTS.config.shared_configs import BaseDatasetConfig
from TTS.tts.models.xtts import XttsArgs, XttsAudioConfig

# Fix for PyTorch 2.6+ unpickling
add_safe_globals([
    XttsConfig,
    BaseDatasetConfig,
    XttsArgs,
    XttsAudioConfig
])

app = Flask(__name__)
CORS(app)

# --- Load XTTS v2 model ---
print("Loading model: tts_models/multilingual/multi-dataset/xtts_v2")
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2")

@app.route("/tts", methods=["POST"])
def tts_endpoint():
    data = request.get_json()
    text = data.get("text", "")

    if not text:
        return jsonify({"error": "No text provided"}), 400

    output_path = "output.wav"
    speaker_path = "baymax.wav"  # your cloned voice sample
    language = "en"

    if not os.path.exists(speaker_path):
        return jsonify({"error": "Baymax voice sample not found!"}), 404

    # 🔊 Generate speech using Baymax's voice
    tts.tts_to_file(
        text=text,
        speaker_wav=speaker_path,
        language=language,
        file_path=output_path
    )

    return send_file(output_path, mimetype="audio/wav")

if __name__ == "__main__":
    NGROK_AUTH_TOKEN = "2uCdO3z7ylG2wEHFveNC9TBuAtP_6KUcwA8cAhetjr9ZVWQWG"
    ngrok.set_auth_token(NGROK_AUTH_TOKEN)
    public_url = ngrok.connect(5000)
    print(f" * TTS Service is running at: {public_url}")
    app.run(host="0.0.0.0", port=5000)
