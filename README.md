# AI-Powered Notes & Search Web App

A full-stack web application that allows users to create accounts, manage notes, and perform AI-powered semantic search to find relevant notes based on meaning rather than keywords.

## Features

- **User Authentication**: Register, login, and session management with JWT tokens
- **Notes Management**: Create, read, update, and delete personal notes
- **AI-Powered Search**: Semantic search using OpenAI embeddings to find notes by meaning
- **Modern UI**: Clean and intuitive React-based interface
- **Fully Containerized**: Docker setup with separate containers for frontend, backend, and database

## Tech Stack

### Frontend
- React 18
- Vite
- React Router
- Axios
- CSS3

### Backend
- Node.js with Express
- Mongoose (MongoDB ODM)
- MongoDB
- JWT for authentication
- OpenAI API for embeddings

### Infrastructure
- Docker & Docker Compose
- MongoDB (containerized)

## Prerequisites

- Docker and Docker Compose installed
- OpenAI API key (for AI search functionality)

## Setup Instructions

1. **Clone the repository** (if applicable) or navigate to the project directory

2. **Set up environment variables**

   Create a `.env` file in the `backend/` directory:
   ```env
   # Server Port
   PORT=5000
   
   # MongoDB Connection URI
   # For MongoDB Atlas (cloud): mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority
   # Example: mongodb+srv://adarsh:adarsh@cluster0.plu9n.mongodb.net/notesdb?retryWrites=true&w=majority
   # For local MongoDB: mongodb://localhost:27017/notesdb
   # For Docker: mongodb://notesuser:notespass@mongodb:27017/notesdb?authSource=admin
   MONGODB_URI=mongodb+srv://adarsh:adarsh@cluster0.plu9n.mongodb.net/notesdb?retryWrites=true&w=majority
   
   # JWT Secret (change in production)
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   
   # OpenAI API Key (required for AI search functionality)
   OPENAI_API_KEY=your-openai-api-key-here
   ```

   Or set it when running docker-compose:
   ```bash
   OPENAI_API_KEY=your-key-here docker-compose up
   ```

3. **Build and start all services**

   ```bash
   docker-compose up --build
   ```

   This will:
   - Start MongoDB database
   - Build and start the backend API
   - Build and start the frontend application

4. **Access the application**

   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - MongoDB: localhost:27017

## Usage

1. **Register/Login**: Create a new account or login with existing credentials
2. **Create Notes**: Click "Create New Note" to add notes with title and content
3. **View Notes**: All your notes are displayed on the dashboard
4. **Edit Notes**: Click "Edit" on any note to modify it
5. **Delete Notes**: Click "Delete" to remove a note (with confirmation)
6. **AI Search**: Use the search bar to find notes by natural language queries. The system uses semantic similarity to match your query with note content.

## Project Structure

```
task/
├── backend/
│   ├── src/
│   │   ├── routes/         # API routes (auth, notes, search)
│   │   ├── controllers/     # Route controllers
│   │   ├── models/          # MongoDB models (User, Note)
│   │   ├── middleware/      # Authentication middleware
│   │   ├── config/          # Database configuration
│   │   ├── utils/           # Utility functions (embeddings)
│   │   └── index.js         # Express server setup
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── utils/        # API and auth utilities
│   │   └── App.jsx       # Main app component
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Notes
- `GET /api/notes` - Get all user's notes
- `GET /api/notes/:id` - Get single note
- `POST /api/notes` - Create new note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note

### Search
- `POST /api/search` - AI-powered semantic search

All endpoints (except auth) require JWT token in Authorization header: `Bearer <token>`

## Database Schema

MongoDB collections:

- **User**: _id, email, password (hashed), name, createdAt, updatedAt
- **Note**: _id, title, content, embedding (JSON string), userId, createdAt, updatedAt

## Assumptions Made

1. **OpenAI API**: The application uses OpenAI's `text-embedding-3-small` model for generating embeddings. You need a valid OpenAI API key.

2. **Similarity Threshold**: Search results with similarity score below 0.3 are filtered out to improve relevance.

3. **JWT Expiration**: Tokens expire after 7 days. Users need to login again after expiration.

4. **Password Security**: Passwords are hashed using bcrypt with 10 salt rounds.

5. **Embedding Storage**: Note embeddings are stored as JSON strings in MongoDB. For production, consider using a vector database like Pinecone or MongoDB Atlas Vector Search.

6. **Frontend API URL**: The frontend expects the backend at `http://localhost:5000/api` by default. This can be configured via `VITE_API_URL` environment variable.

## Improvements for Production

1. **Vector Database**: Use MongoDB Atlas Vector Search or a dedicated vector database (Pinecone, Weaviate) for better embedding storage and similarity search performance.

2. **Error Handling**: More comprehensive error handling and user-friendly error messages.

3. **Input Validation**: Add more robust input validation and sanitization on both frontend and backend.

4. **Rate Limiting**: Implement rate limiting on API endpoints to prevent abuse.

5. **Caching**: Add caching for frequently accessed notes and search results.

6. **Pagination**: Implement pagination for notes list when there are many notes.

7. **Note Categories/Tags**: Add ability to categorize or tag notes for better organization.

8. **Rich Text Editor**: Support for markdown or rich text editing in notes.

9. **File Attachments**: Allow users to attach files to notes.

10. **Search History**: Save and display recent search queries.

11. **Export/Import**: Allow users to export their notes or import from other formats.

12. **Testing**: Add unit tests, integration tests, and E2E tests.

13. **CI/CD**: Set up continuous integration and deployment pipelines.

14. **Monitoring**: Add logging, monitoring, and error tracking (e.g., Sentry).

15. **Security Enhancements**:
    - HTTPS in production
    - CORS configuration
    - NoSQL injection prevention (Mongoose handles this)
    - XSS protection
    - Content Security Policy headers

16. **Performance**:
    - Optimize database queries with proper indexing
    - Implement lazy loading for notes
    - Add service worker for offline support

## Development

To run in development mode (without Docker):

### Backend
```bash
cd backend
npm install
# Create .env file with MongoDB connection and other variables
# Copy .env.example to .env and update with your values:
# MONGODB_URI=mongodb+srv://adarsh:adarsh@cluster0.plu9n.mongodb.net/notesdb?retryWrites=true&w=majority
# JWT_SECRET=your-secret-key
# OPENAI_API_KEY=your-api-key
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## License

This project is created as a take-home assignment.

