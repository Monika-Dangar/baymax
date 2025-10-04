# Backend Server

This server provides a `/chat` endpoint that takes a user's message, gets a response from an LLM, forwards it to a TTS service, and returns the response text, audio, and visemes to the frontend.

## Setup

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Create a `.env` file** in this directory and add the following variables:
    ```
    TTS_API_URL=http://your-ngrok-url-for-python-service/tts
    GEMINI_API_KEY=your_gemini_api_key_here
    ```

## Running the Server

```bash
npm start
```

To use a different port, you can set the `PORT` environment variable.
