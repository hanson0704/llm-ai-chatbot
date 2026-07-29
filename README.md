# LLM-Powered AI Chatbot

A full-stack, AI-powered conversational chatbot built with the MERN stack (MongoDB, Express, React, Node.js) and integrated with the Google Gemini API.

## Features (In Progress)

- **Authentication:** Secure user registration and login using JWT and bcrypt.
- **AI Chat Interface:** Natural language interactions powered by the Gemini LLM.
- **Conversation History:** Save, retrieve, and continue previous chat sessions.
- **Dynamic UI:** A beautiful, responsive frontend built with React, Vite, and Tailwind CSS.
- **User Dashboard:** Profile management and conversation statistics.

## Tech Stack

### Frontend
- React.js (via Vite)
- Tailwind CSS

### Backend
- Node.js & Express.js
- MongoDB (via Mongoose)
- Google Gemini API (`@google/generative-ai` SDK)
- JWT & bcrypt for Authentication

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed locally or an Atlas cluster available
- A Google Gemini API Key

### Backend Setup
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Ensure your `.env` file in the `backend/` directory is configured properly (see below).
4. Start the server (development mode):
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## Roadmap

This project is currently being developed following a comprehensive two-week implementation plan.
