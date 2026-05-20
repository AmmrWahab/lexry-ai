import mongoose from 'mongoose';

const SubmissionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  slot: {
    type: String,
    default: '', // Store scheduling calendar slot if chosen
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

// Prevent model overwriting on hot-reloads
let Submission;
try {
  Submission = mongoose.model('Submission');
} catch (e) {
  Submission = mongoose.model('Submission', SubmissionSchema);
}

export default Submission;
