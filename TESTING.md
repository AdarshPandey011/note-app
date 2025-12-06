# Testing Guide

This guide explains how to test all the functions in the application.

## Prerequisites

1. Make sure MongoDB is running and accessible
2. Create a `.env` file in the `backend/` directory with:
   ```env
   MONGODB_URI=mongodb+srv://adarsh:adarsh@cluster0.plu9n.mongodb.net/notesdb?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-jwt-key
   OPENAI_API_KEY=your-openai-api-key
   PORT=5000
   ```

## Running Tests

### Option 1: Automated Test Script

1. Start the backend server:
   ```bash
   cd backend
   npm install  # if not already done
   npm start
   ```

2. In another terminal, run the test script:
   ```bash
   cd backend
   npm test
   ```

   Or directly:
   ```bash
   node test-api.js
   ```

The test script will automatically test:
- ✅ Health check endpoint
- ✅ User registration
- ✅ User login
- ✅ Create note
- ✅ Get all notes
- ✅ Get note by ID
- ✅ Update note
- ✅ AI-powered search
- ✅ Delete note

### Option 2: Manual Testing with curl

#### 1. Health Check
```bash
curl http://localhost:5000/api/health
```

#### 2. Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

Save the `token` from the response.

#### 3. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

#### 4. Create Note
```bash
curl -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"title":"My Note","content":"This is my note content"}'
```

Save the `id` from the response.

#### 5. Get All Notes
```bash
curl http://localhost:5000/api/notes \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

#### 6. Get Note by ID
```bash
curl http://localhost:5000/api/notes/NOTE_ID_HERE \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

#### 7. Update Note
```bash
curl -X PUT http://localhost:5000/api/notes/NOTE_ID_HERE \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"title":"Updated Title","content":"Updated content"}'
```

#### 8. AI Search
```bash
curl -X POST http://localhost:5000/api/search \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"query":"find notes about testing"}'
```

#### 9. Delete Note
```bash
curl -X DELETE http://localhost:5000/api/notes/NOTE_ID_HERE \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Expected Results

### Successful Responses

- **Health Check**: `{"status":"ok"}`
- **Register/Login**: `{"token":"...","user":{"id":"...","email":"...","name":"..."}}`
- **Create Note**: `{"id":"...","title":"...","content":"...","createdAt":"...","updatedAt":"..."}`
- **Get Notes**: Array of note objects
- **Search**: `{"results":[...],"query":"..."}`
- **Delete**: `{"message":"Note deleted successfully"}`

### Common Issues

1. **MongoDB Connection Error**: Check `MONGODB_URI` in `.env` file
2. **401 Unauthorized**: Make sure you're including the `Authorization: Bearer TOKEN` header
3. **OpenAI API Error**: Check `OPENAI_API_KEY` in `.env` file (required for search)
4. **404 Not Found**: Check if the note ID exists and belongs to the authenticated user

## Testing Frontend

1. Start the backend server
2. Start the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
3. Open http://localhost:3000 in your browser
4. Test the UI:
   - Register a new account
   - Login
   - Create notes
   - Edit notes
   - Search notes
   - Delete notes

