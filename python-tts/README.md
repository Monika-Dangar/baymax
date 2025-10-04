# Python TTS Service for Google Colab

This service provides a minimal Flask API to generate speech and visemes using Coqui TTS. It is designed to be run in a Google Colab environment and exposed via ngrok.

## Google Colab + ngrok Setup

1.  **Open a new Google Colab notebook.**

2.  **Install Dependencies:** In a Colab cell, run the following commands to install the necessary libraries. This uses the specific TTS version you have tested.
    ```python
    !pip install flask flask-cors pyngrok
    !pip install TTS==0.22.0 numpy==1.23.5
    ```

3.  **Create the API:** In the next cell, paste the entire content of the `app.py` file.

4.  **Run the Service with ngrok:** In a final cell, add the following code. This will start the Flask app and create a public URL for it.
    ```python
    from pyngrok import ngrok

    # --- Your ngrok Authtoken ---
    # Sign up for a free account at https://dashboard.ngrok.com/get-started/your-authtoken
    # and replace "your_ngrok_auth_token_here" with your actual token.
    NGROK_AUTH_TOKEN = "your_ngrok_auth_token_here"

    # --- Start the API ---
    ngrok.set_auth_token(NGROK_AUTH_TOKEN)
    public_url = ngrok.connect(5000)
    print(f" * TTS Service is running at: {public_url}")
    app.run(host='0.0.0.0', port=5000)
    ```

5.  **Update Backend Configuration:**
    -   After running the final cell, Colab will display a public URL (e.g., `https://<random-string>.ngrok.io`).
    -   Copy this URL and paste it into the `TTS_API_URL` variable in your backend's `.env` file.
    -   **Important:** Make sure to append `/tts` to the URL, like this:
        `TTS_API_URL=https://<random-string>.ngrok.io/tts`

Your TTS service is now ready to be called by the Node.js backend.