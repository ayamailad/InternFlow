import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const attendanceSchema = new Schema({
  internId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['present', 'absent_justified', 'absent_unjustified'],
    default: 'present'
  }
});

export default mongoose.model('Attendance', attendanceSchema);