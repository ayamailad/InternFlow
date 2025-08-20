import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const InternshipSchema = new Schema({
  internId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  supervisorId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  themeId: {
    type: Schema.Types.ObjectId,
    ref: 'Theme'
  },
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  finalReportUrl: {
    type: String
  },
  status: {
    type: String,
    enum: ['active', 'completed'],
    default: 'active'
  }
});

export default mongoose.model('Internship', InternshipSchema);