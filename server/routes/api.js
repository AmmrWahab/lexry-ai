import express from 'express';
import { connectDB, getSubmissions, createSubmission } from '../db.js';

// Pre-import models so mongoose registers them
import '../models/Submission.js';

const router = express.Router();

// 1. Health check & status endpoint
router.get('/status', async (req, res) => {
  const isMongoActive = await connectDB();
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Lexry API Service',
    database: {
      type: isMongoActive ? 'MongoDB (Atlas/Cloud)' : 'Local File storage (fallback)',
      connected: isMongoActive
    }
  });
});

// 2. Fetch all submissions (for status dashboard or feedback)
router.get('/submissions', async (req, res) => {
  try {
    await connectDB();
    const submissions = await getSubmissions();
    res.json({ success: true, count: submissions.length, data: submissions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 3. Create a new submission (contact form or scheduling slot)
router.post('/submissions', async (req, res) => {
  try {
    const { name, email, company, description, slot } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        error: 'Name and Email are required fields.'
      });
    }

    await connectDB();
    const sub = await createSubmission({
      name,
      email,
      company: company || '',
      description: description || '',
      slot: slot || ''
    });

    res.status(201).json({
      success: true,
      message: slot ? 'Consultation slot booked successfully!' : 'Message received successfully!',
      data: sub
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
