# Browser Testing Guide

## ✅ Servers Status

Both servers are now running:

- **Backend API**: http://localhost:5000
- **Frontend App**: http://localhost:3000

## 🌐 Access in Browser

1. **Open your web browser** (Chrome, Firefox, Safari, etc.)

2. **Navigate to**: http://localhost:3000

3. **You should see**: The AI-Powered Notes login page

## 🧪 Testing Steps

### 1. Register a New User
- Click on "Register" or go to http://localhost:3000/register
- Enter:
  - Name (optional)
  - Email: `test@example.com`
  - Password: `password123`
- Click "Register"
- You should be redirected to the dashboard

### 2. Create a Note
- Click the "+ Create New Note" button
- Enter:
  - Title: `My First Note`
  - Content: `This is a test note to verify the application is working.`
- Click "Create"
- The note should appear in your notes list

### 3. View Notes
- You should see your created note in the dashboard
- Notes are displayed in a grid layout

### 4. Edit a Note
- Click "Edit" on any note
- Modify the title or content
- Click "Update"
- Changes should be saved

### 5. AI Search
- In the search bar, type: `test note`
- Click "Search"
- Your note should appear in search results with a similarity score

### 6. Delete a Note
- Click "Delete" on any note
- Confirm the deletion
- The note should be removed

### 7. Logout
- Click "Logout" in the top right
- You should be redirected to the login page

## 🔍 Troubleshooting

### If the page doesn't load:
1. Check if both servers are running:
   ```bash
   # Check backend
   curl http://localhost:5000/api/health
   
   # Check frontend
   curl http://localhost:3000
   ```

2. Check browser console (F12) for errors

3. Verify MongoDB connection in backend logs

### Common Issues:

**"Network Error" or "Failed to fetch"**
- Make sure backend is running on port 5000
- Check browser console for CORS errors

**"Invalid credentials"**
- Make sure you're using the correct email/password
- Try registering a new user

**"Search not working"**
- Check if OPENAI_API_KEY is set in backend/.env
- Check backend logs for OpenAI API errors

## 📊 Expected Behavior

✅ Login/Register pages should load
✅ Dashboard shows after successful login
✅ Notes can be created, edited, and deleted
✅ Search returns relevant results
✅ All UI elements are responsive and styled

## 🛑 To Stop Servers

Press `Ctrl+C` in the terminal windows where servers are running, or:

```bash
# Kill backend
lsof -ti:5000 | xargs kill

# Kill frontend
lsof -ti:3000 | xargs kill
```

