import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';

const MONGODB_URI = process.env.MONGODB_URI;
let isConnected = false;

// Graceful in-memory and local-file fallback store for submissions
const FALLBACK_DB_PATH = path.join(process.cwd(), 'fallback_db.json');

export async function connectDB() {
  if (!MONGODB_URI) {
    console.warn('⚠️ MONGODB_URI is not defined in environment variables.');
    console.warn('💻 Running application in Fallback Mode using local JSON storage.');
    return false;
  }

  if (isConnected) {
    return true;
  }

  try {
    const opts = {
      bufferCommands: false,
    };
    await mongoose.connect(MONGODB_URI, opts);
    isConnected = true;
    console.log('✅ Connected to MongoDB successfully.');
    return true;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    console.log('💻 Falling back to local JSON storage fallback_db.json');
    return false;
  }
}

// Submissions database layer supporting transparent fallback
export async function getSubmissions() {
  if (isConnected) {
    try {
      const Submission = mongoose.model('Submission');
      return await Submission.find({}).sort({ createdAt: -1 });
    } catch (err) {
      console.error('Error fetching submissions from MongoDB:', err);
    }
  }

  // Fallback storage
  try {
    if (fs.existsSync(FALLBACK_DB_PATH)) {
      const data = fs.readFileSync(FALLBACK_DB_PATH, 'utf-8');
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Error reading fallback DB:', e);
  }
  return [];
}

export async function createSubmission(data) {
  const newRecord = {
    ...data,
    id: data.id || Math.random().toString(36).substring(2, 9),
    createdAt: new Date().toISOString()
  };

  if (isConnected) {
    try {
      const Submission = mongoose.model('Submission');
      const doc = new Submission(newRecord);
      await doc.save();
      console.log('📝 Saved submission to MongoDB:', doc._id);
      return doc;
    } catch (err) {
      console.error('Could not save to MongoDB, saving to fallback:', err);
    }
  }

  // Save to fallback file
  try {
    const list = await getSubmissions();
    list.unshift(newRecord);
    fs.writeFileSync(FALLBACK_DB_PATH, JSON.stringify(list, null, 2), 'utf-8');
    console.log('📝 Saved submission to local fallback JSON file.');
    return newRecord;
  } catch (e) {
    console.error('Error writing fallback DB:', e);
    return newRecord;
  }
}
