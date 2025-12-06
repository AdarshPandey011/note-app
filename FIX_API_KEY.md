# Fix: Internal Server Error When Creating Notes

## Problem
You're getting "Internal server error" when creating notes because the OpenAI API key is not configured correctly.

## Solution

### Option 1: Get a Valid OpenAI API Key (Recommended for AI Search)

1. **Get your OpenAI API key:**
   - Go to https://platform.openai.com/api-keys
   - Sign in or create an account
   - Create a new API key
   - Copy the key

2. **Update your .env file:**
   ```bash
   cd backend
   # Edit .env file and replace the placeholder
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

3. **Restart the backend server:**
   - Stop the current server (Ctrl+C)
   - Start it again: `npm start`

### Option 2: Create Notes Without AI Search (Temporary Fix)

The application has been updated to allow creating notes even without a valid OpenAI API key. However, **AI search will not work** without a valid key.

**Notes created without embeddings:**
- ✅ Can be created, edited, and deleted
- ✅ Will appear in your notes list
- ❌ Will NOT appear in AI search results

## How to Check Your Current API Key

```bash
cd backend
grep OPENAI_API_KEY .env
```

If it shows `OPENAI_API_KEY=your-openai-api-key-here`, you need to update it.

## After Fixing

1. **Restart the backend server**
2. **Try creating a note again** - it should work now
3. **Test AI search** - it should work if you have a valid API key

## Note

- The application now handles missing/invalid API keys gracefully
- Notes can be created without embeddings (but search won't work)
- You'll see a warning in the server logs if embedding generation fails
- This is intentional - the app works even without OpenAI, just without AI search

