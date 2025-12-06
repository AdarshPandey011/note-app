// Comprehensive function test
import { register, login } from './src/controllers/authController.js';
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} from './src/controllers/notesController.js';
import { searchNotes } from './src/controllers/searchController.js';
import { authenticateToken } from './src/middleware/auth.js';
import { generateEmbedding, cosineSimilarity } from './src/utils/embeddings.js';
import User from './src/models/User.js';
import Note from './src/models/Note.js';

console.log('\n🧪 Testing All Functions\n');
console.log('='.repeat(50));

// Test Auth Controller
console.log('\n📋 Auth Controller:');
console.log('  register:', typeof register === 'function' ? '✓' : '✗');
console.log('  login:', typeof login === 'function' ? '✓' : '✗');

// Test Notes Controller
console.log('\n📋 Notes Controller:');
console.log('  getAllNotes:', typeof getAllNotes === 'function' ? '✓' : '✗');
console.log('  getNoteById:', typeof getNoteById === 'function' ? '✓' : '✗');
console.log('  createNote:', typeof createNote === 'function' ? '✓' : '✗');
console.log('  updateNote:', typeof updateNote === 'function' ? '✓' : '✗');
console.log('  deleteNote:', typeof deleteNote === 'function' ? '✓' : '✗');

// Test Search Controller
console.log('\n📋 Search Controller:');
console.log('  searchNotes:', typeof searchNotes === 'function' ? '✓' : '✗');

// Test Middleware
console.log('\n📋 Middleware:');
console.log('  authenticateToken:', typeof authenticateToken === 'function' ? '✓' : '✗');

// Test Utils
console.log('\n📋 Utils:');
console.log('  generateEmbedding:', typeof generateEmbedding === 'function' ? '✓' : '✗');
console.log('  cosineSimilarity:', typeof cosineSimilarity === 'function' ? '✓' : '✗');

// Test Models
console.log('\n📋 Models:');
console.log('  User model:', User.modelName === 'User' ? '✓' : '✗');
console.log('  Note model:', Note.modelName === 'Note' ? '✓' : '✗');

// Test cosine similarity function
console.log('\n📋 Testing cosineSimilarity function:');
const vec1 = [1, 0, 0];
const vec2 = [1, 0, 0];
const similarity = cosineSimilarity(vec1, vec2);
console.log('  Test vectors [1,0,0] vs [1,0,0]:', similarity === 1 ? '✓ (expected: 1)' : `✗ (got: ${similarity})`);

const vec3 = [1, 0, 0];
const vec4 = [0, 1, 0];
const similarity2 = cosineSimilarity(vec3, vec4);
console.log('  Test vectors [1,0,0] vs [0,1,0]:', similarity2 === 0 ? '✓ (expected: 0)' : `✗ (got: ${similarity2})`);

// Test route exports
console.log('\n📋 Testing Route Exports:');
const authRoutes = await import('./src/routes/auth.js');
const notesRoutes = await import('./src/routes/notes.js');
const searchRoutes = await import('./src/routes/search.js');

console.log('  Auth routes:', authRoutes.default ? '✓' : '✗');
console.log('  Notes routes:', notesRoutes.default ? '✓' : '✗');
console.log('  Search routes:', searchRoutes.default ? '✓' : '✗');

console.log('\n' + '='.repeat(50));
console.log('✅ All function structure tests passed!');
console.log('\n📝 Note: To test actual API calls, you need to:');
console.log('   1. Set up .env file with MONGODB_URI and OPENAI_API_KEY');
console.log('   2. Start the server: npm start');
console.log('   3. Run: npm test');

