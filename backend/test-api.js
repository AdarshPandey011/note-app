import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_BASE_URL = process.env.API_URL || 'http://localhost:5000/api';

let authToken = '';
let userId = '';
let noteId = '';

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function testHealthCheck() {
  log('\n=== Testing Health Check ===', 'blue');
  try {
    const response = await axios.get(`${API_BASE_URL}/health`);
    if (response.data.status === 'ok') {
      log('✓ Health check passed', 'green');
      return true;
    }
  } catch (error) {
    log('✗ Health check failed', 'red');
    log(`Error: ${error.message}`, 'red');
  }
  return false;
}

async function testRegister() {
  log('\n=== Testing User Registration ===', 'blue');
  try {
    const testEmail = `test${Date.now()}@example.com`;
    const response = await axios.post(`${API_BASE_URL}/auth/register`, {
      email: testEmail,
      password: 'testpassword123',
      name: 'Test User',
    });

    if (response.data.token && response.data.user) {
      authToken = response.data.token;
      userId = response.data.user.id;
      log('✓ Registration successful', 'green');
      log(`  User ID: ${userId}`, 'yellow');
      log(`  Email: ${testEmail}`, 'yellow');
      return true;
    }
  } catch (error) {
    log('✗ Registration failed', 'red');
    log(`Error: ${error.response?.data?.error || error.message}`, 'red');
  }
  return false;
}

async function testLogin() {
  log('\n=== Testing User Login ===', 'blue');
  try {
    // First register a user
    const testEmail = `login${Date.now()}@example.com`;
    await axios.post(`${API_BASE_URL}/auth/register`, {
      email: testEmail,
      password: 'testpassword123',
    });

    // Then login
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: testEmail,
      password: 'testpassword123',
    });

    if (response.data.token && response.data.user) {
      authToken = response.data.token;
      userId = response.data.user.id;
      log('✓ Login successful', 'green');
      return true;
    }
  } catch (error) {
    log('✗ Login failed', 'red');
    log(`Error: ${error.response?.data?.error || error.message}`, 'red');
  }
  return false;
}

async function testCreateNote() {
  log('\n=== Testing Create Note ===', 'blue');
  try {
    const response = await axios.post(
      `${API_BASE_URL}/notes`,
      {
        title: 'Test Note',
        content: 'This is a test note content for testing purposes.',
      },
      {
        headers: { Authorization: `Bearer ${authToken}` },
      }
    );

    if (response.data.id && response.data.title) {
      noteId = response.data.id;
      log('✓ Create note successful', 'green');
      log(`  Note ID: ${noteId}`, 'yellow');
      return true;
    }
  } catch (error) {
    log('✗ Create note failed', 'red');
    log(`Error: ${error.response?.data?.error || error.message}`, 'red');
  }
  return false;
}

async function testGetAllNotes() {
  log('\n=== Testing Get All Notes ===', 'blue');
  try {
    const response = await axios.get(`${API_BASE_URL}/notes`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });

    if (Array.isArray(response.data)) {
      log('✓ Get all notes successful', 'green');
      log(`  Found ${response.data.length} note(s)`, 'yellow');
      return true;
    }
  } catch (error) {
    log('✗ Get all notes failed', 'red');
    log(`Error: ${error.response?.data?.error || error.message}`, 'red');
  }
  return false;
}

async function testGetNoteById() {
  log('\n=== Testing Get Note By ID ===', 'blue');
  if (!noteId) {
    log('✗ No note ID available', 'red');
    return false;
  }

  try {
    const response = await axios.get(`${API_BASE_URL}/notes/${noteId}`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });

    if (response.data.id === noteId) {
      log('✓ Get note by ID successful', 'green');
      return true;
    }
  } catch (error) {
    log('✗ Get note by ID failed', 'red');
    log(`Error: ${error.response?.data?.error || error.message}`, 'red');
  }
  return false;
}

async function testUpdateNote() {
  log('\n=== Testing Update Note ===', 'blue');
  if (!noteId) {
    log('✗ No note ID available', 'red');
    return false;
  }

  try {
    const response = await axios.put(
      `${API_BASE_URL}/notes/${noteId}`,
      {
        title: 'Updated Test Note',
        content: 'This is the updated content of the test note.',
      },
      {
        headers: { Authorization: `Bearer ${authToken}` },
      }
    );

    if (response.data.title === 'Updated Test Note') {
      log('✓ Update note successful', 'green');
      return true;
    }
  } catch (error) {
    log('✗ Update note failed', 'red');
    log(`Error: ${error.response?.data?.error || error.message}`, 'red');
  }
  return false;
}

async function testSearchNotes() {
  log('\n=== Testing AI Search ===', 'blue');
  try {
    const response = await axios.post(
      `${API_BASE_URL}/search`,
      {
        query: 'test note content',
      },
      {
        headers: { Authorization: `Bearer ${authToken}` },
      }
    );

    if (response.data.results && Array.isArray(response.data.results)) {
      log('✓ AI search successful', 'green');
      log(`  Found ${response.data.results.length} result(s)`, 'yellow');
      return true;
    }
  } catch (error) {
    log('✗ AI search failed', 'red');
    log(`Error: ${error.response?.data?.error || error.message}`, 'red');
    if (error.response?.data?.error?.includes('OpenAI')) {
      log('  Note: Make sure OPENAI_API_KEY is set in .env file', 'yellow');
    }
  }
  return false;
}

async function testDeleteNote() {
  log('\n=== Testing Delete Note ===', 'blue');
  if (!noteId) {
    log('✗ No note ID available', 'red');
    return false;
  }

  try {
    const response = await axios.delete(`${API_BASE_URL}/notes/${noteId}`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });

    if (response.data.message) {
      log('✓ Delete note successful', 'green');
      return true;
    }
  } catch (error) {
    log('✗ Delete note failed', 'red');
    log(`Error: ${error.response?.data?.error || error.message}`, 'red');
  }
  return false;
}

async function runAllTests() {
  log('\n🚀 Starting API Tests...\n', 'blue');

  const results = {
    healthCheck: await testHealthCheck(),
    register: await testRegister(),
    login: await testLogin(),
    createNote: await testCreateNote(),
    getAllNotes: await testGetAllNotes(),
    getNoteById: await testGetNoteById(),
    updateNote: await testUpdateNote(),
    searchNotes: await testSearchNotes(),
    deleteNote: await testDeleteNote(),
  };

  log('\n📊 Test Results Summary:', 'blue');
  log('========================', 'blue');
  Object.entries(results).forEach(([test, passed]) => {
    const status = passed ? '✓ PASS' : '✗ FAIL';
    const color = passed ? 'green' : 'red';
    log(`${status.padEnd(10)} ${test}`, color);
  });

  const passed = Object.values(results).filter(Boolean).length;
  const total = Object.keys(results).length;

  log('\n========================', 'blue');
  log(`Total: ${passed}/${total} tests passed`, passed === total ? 'green' : 'yellow');

  if (passed === total) {
    log('\n🎉 All tests passed!', 'green');
  } else {
    log('\n⚠️  Some tests failed. Check the errors above.', 'yellow');
  }
}

// Run tests
runAllTests().catch((error) => {
  log('\n✗ Test runner error:', 'red');
  log(error.message, 'red');
  process.exit(1);
});

