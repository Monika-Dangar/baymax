# Frontend Application

This is a React application that displays a 3D model of Baymax and allows you to interact with it.

## Setup

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Create a `.env` file** in this directory and add the following variable:
    ```
    VITE_API_URL=http://localhost:3001
    ```

3.  **Add the 3D Model:**
    - Obtain a `Baymax.glb` file with morph targets for lip-syncing.
    - Place it in the `public` directory of this frontend application.

## Running the Application

```bash
npm run dev
```

This will start the development server, and you can view the application in your browser at the address provided.