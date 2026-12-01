ChatGPT Clone – Full Stack Application

## Project Overview
This project is ChatGPT-inspired conversational application build using React.js and Django REST Framework.
It provides an interface where users can submit messages and receive AI-generated responses.The application supports real-time response streaming to simulate the conversational experience of ChatGPT.

## Features
- Interactive conversational chat interface.
- Create and manage conversations.
- Send messages and receive AI-generated responses.
- Stream AI responses in real time.
- Render Markdown-formatted responses.
- Syntax highlighting for code snippets.
- Responsive user interface.
- Export and download chat in md or json format.
- Copy response from clipboard.
- Quick chat via suggestions.
- Follow up chat in the saved old chats.
- Search or delete old save chats.
- Backend API integration with Groq
- Toggle Theme.

## Tech Stack
- Frontend : React.js, Redux, Material UI(MUI), JavaScript (ES6+).
- Backend : Python, Django, Django REST Framework, SQLite

## AI Integration
- Groq API / LLM integration (update according to your implementation)
- Streaming responses

## Prerequisites

Ensure the following software and configurations are available before running the application.

### Frontend Requirements

- Node.js: v22.17.0
- npm: Package manager (included with Node.js)
- React: v19.3.1
- Vite: v8.3.6
- Material UI: v9.6.0

### Backend Requirements

- Python: 3.11
- Django: 4.2.27
- Django REST Framework
- Groq Python SDK
- SQLite: Database

## API Configuration

- A valid Groq API key.
- Environment variables configured in the backend `.env` file.

Example:
```
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
SECRET_KEY=your_django_secret_key
DEBUG=True
```

## Development Tools

- Git
- Visual Studio Code or PyCharm
- Postman (optional, for API testing)
- Modern web browser

## Local Setup

### 1. Back-end Setup
For macOS / Linux
```bash
cd back-end

# Create virtual environment
python3 -m venv .venv

# Activate virtual environment
source .venv/bin/activate

# Install dependencies
python -m pip install -r requirements.txt

# Configure environment variables
cp .env.example .env

# Run database migrations
python manage.py migrate

# Start Django server
python manage.py runserver
```
For Windows PowerShell

```bash
cd back-end

# Create virtual environment
py -m venv .venv

# Activate virtual environment
.venv\Scripts\Activate.ps1

# Install dependencies
python -m pip install -r requirements.txt

# Configure environment variables
Copy-Item .env.example .env

# Run database migrations
python manage.py migrate

# Start Django server
python manage.py runserver
```

The API runs at http://127.0.0.1:8000/api/

To generate a `SECRET_KEY`:
```bash
python3 -c "import secrets; print(secrets.token_urlsafe(50))"
```

### 2. Front-end
In a second terminal:
```bash
cd front-end
npm install
cp .env.example .env
npm run dev
```
Note
- The .env.example file already includes the backend API URL (VITE_API_URL=http://127.0.0.1:8000/api). Copying it to .env configures the frontend to connect to the local Django backend.

Open http://localhost:5173, register an account, and start chatting.

## Docker Requirements
- Docker Desktop
- Git

## Setup

- Clone the repository.
- Configure the required environment variables.
- Create the backend environment file
```cp back-end/.env.example back-end/.env```

- Enter your own Groq API key and Django secret key in back-end/.env

- Run:
```bash
docker compose up --build
```

## Access

- Frontend: http://localhost:5173
- Backend: http://localhost:8000

## Project structure
```
CHATGPT-CLONE/
├── back-end/    config/, users/, chat/ (models, views, serializers, services/)
├── front-end/   src/ (api, components, store, utils)
└── README.md
```

## Data Models
- User: Django built-in user
- Conversation: user(FK),title,created_at,updated_at
- Message: conversation(FK,related_name=messages),role(user or assistant),content,created_at

## API
All routes except register and login need the header `Authorization: Bearer <access token>`.

- POST : `/api/auth/register/` (Create an account)
- POST : `/api/auth/login/` (Get access and refresh token)
- POST : `api/auth/refresh/` (Get a new access token)
- GET,POST : `/api/conversations/` (List my chats, create a chat)
- GET, PUT, PATCH, DELETE : `/api/conversations/<id>/` (Open (with messages), rename, delete)
- GET,POST : `/api/conversations/<id>/messages/` (List or add a message )
- POST : `/api/conversations/<id>/stream/` (Send `{ "content": "..." }` and stream the reply)

Authentication: Conversation endpoints require a valid JWT access token.

## Architecture and Key Design Decisions

The application follows a simple client-server architecture. The React frontend communicates with the Django REST Framework backend through REST APIs. Django handles user authentication, conversation management, and message processing. SQLite stores user and conversation data, while Groq API is used to generate AI responses. Server-Sent Events (SSE) are used to stream responses from the backend to the frontend.

- React + Django REST Framework: Chosen to separate frontend presentation from backend business logic.
- JWT Authentication: Used to authenticate API requests without maintaining server-side session state.
- SQLite: Used for simple local development without requiring a separate database server.
- Server-Sent Events (SSE): Used to stream AI responses incrementally rather than waiting for the complete response.
- Groq API: Used to integrate an external LLM without hosting model weights locally.
- Conversation History: The most recent 20 messages are passed to the LLM to provide conversational context while limiting request size.

## Assumptions
- Users have a valid account to access protected conversation APIs.
- A valid Groq API key is configured in the backend environment.
- The application is intended for local development and technical evaluation.
- The configured LLM model is available through the Groq API.

## Limitations
- SQLite is currently used instead of a production database such as PostgreSQL.
- Only one configured LLM model is currently supported.
- Conversation context is limited to the most recent 20 messages.
- AI response generation depends on the availability and rate limits of the Groq API.
- Production deployment, scaling, and advanced monitoring are not currently implemented.
- Image generation and image-based responses are not currently supported.

## AI Provider and Model Limitations
- Integrated Groq API using the openai/gpt-oss-120b model.
- Selected Groq because its free tier allowed AI integration without additional API usage costs during development.
- The selected model has a knowledge cutoff of June 2024, so it may not provide accurate information about events or developments after that date.
- The application does not currently use web search or external retrieval to fetch real-time information.
- Groq's free tier is subject to usage limits and rate limits, which may affect availability during heavy usage.

