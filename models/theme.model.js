import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const themeSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  supervisorId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  interns: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }]
});

export default mongoose.model('Theme', themeSchema);