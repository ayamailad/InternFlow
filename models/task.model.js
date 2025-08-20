import mongoose from 'mongoose';
const { Schema } = mongoose;

const taskSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  themeId: {
    type: Schema.Types.ObjectId,
    ref: 'Theme',
    required: true
  },
  assignedTo: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }],
  dueDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['todo', 'submitted', 'approved', 'rejected'],
    default: 'todo'
  },
  feedback: {
    type: String
  }
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps
});

const Task = mongoose.model('Task', taskSchema);

export default Task;