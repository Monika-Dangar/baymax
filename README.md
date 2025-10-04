# MERN Stack Baymax Lip-Sync Project

This project is a full-stack MERN application that features a 3D model of Baymax that can lip-sync to text-to-speech audio. 

## Project Structure

-   `frontend/`: A React application created with Vite that displays the Baymax model and handles user interaction.
-   `backend/`: A Node.js and Express server that orchestrates the communication between the frontend, an LLM, and the TTS service.
-   `python-tts/`: A Python and Flask service that uses Coqui TTS to generate audio and visemes from text.

## How to Run the Project

### 1. Baymax 3D Model

-   Download a `Baymax.glb` model. A free one is available at [Sketchfab](https://sketchfab.com/3d-models/baymax-big-hero-6-free-download-b80904116b5343a49c3b38637f5c2667).
-   Place the `Baymax.glb` file in the `frontend/public/` directory.

### 2. Python TTS Service

-   Follow the instructions in the `python-tts/README.md` file to set up and run the TTS service using Google Colab and ngrok.
-   Copy the ngrok URL provided after running the Colab notebook.

### 3. Backend Server

-   Navigate to the `backend/` directory.
-   Follow the instructions in the `backend/README.md` file to install dependencies.
-   In the `.env` file, update the `TTS_API_URL` with the ngrok URL from the previous step.
-   Run the backend server.

### 4. Frontend Application

-   Navigate to the `frontend/` directory.
-   Follow the instructions in the `frontend/README.md` file to install dependencies and run the application.

Once all three parts are running, you can open the frontend application in your browser, type a message, and see Baymax respond and lip-sync to the generated audio.
