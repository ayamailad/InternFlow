import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected'],
    default: 'pending',
  },
  duration: {
    type: Number,
    enum: [1, 2, 3],
    required: true,
  },
  cvUrl: {
    type: String,
    required: true,
  },
  coverLetterUrl: {
    type: String,
    required: true,
  },
  internshipAgreementUrl: {
    type: String,
    required: true,
  },
  submissionDate: {
    type: Date,
    default: Date.now,
  },
});

const Application = mongoose.model('Application', applicationSchema);

export default Application;