# PROVIZ Roadmap & Course Generator

This project is a full-stack application for generating personalized learning roadmaps and course modules using LLMs (Hugging Face API). It consists of a React/TypeScript frontend and a Node.js/Express backend.

## Prerequisites
- Node.js (v18+ recommended)
- npm
- Hugging Face API key (for LLM-powered backend)

## Folder Structure
```
test/
  frontend/   # React app
  backend/    # Express server
```

## Setup Instructions

### 1. Clone the repository
```
cd test
```

### 2. Backend Setup
```
cd backend
npm install
```
Create a `.env` file in `backend/` with:
```
HF_API_KEY=your_huggingface_api_key
```

#### Start the backend server
```
npm start
```
The backend runs on `http://localhost:3001`

### 3. Frontend Setup
```
cd ../frontend
npm install
```

#### Start the frontend app
```
npm run dev
```
The frontend runs on `http://localhost:5173` (default Vite port)

## Usage
1. Open the frontend in your browser.
2. Fill out your user profile and submit.
3. The app will generate a roadmap and course modules using the backend LLM API.

## Troubleshooting
- Ensure both frontend and backend are running.
- Check `.env` for correct Hugging Face API key.
- If you see CORS errors, make sure the backend is running on the correct port.

## Customization
- You can change the LLM model in `backend/index.js` (`model:` field).
- Prompts for roadmap and course generation are also in `backend/index.js`.

