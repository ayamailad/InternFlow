import User from '/home/user/test/models/user.model.js';
import Theme from '../models/theme.model.js';
import Task from '../models/task.model.js';
import Attendance from '../models/attendance.model.js';

// View all assigned interns
export const getAssignedInterns = async (req, res, next) => {
  try {
    const supervisorId = req.user.id;
    const interns = await User.find({ supervisorId: supervisorId, role: 'intern' }).select('-password');
    res.status(200).json(interns);
  } catch (error) {
    next(error);
  }
};

// Create a new theme/project
export const createTheme = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const supervisorId = req.user.id;

    const newTheme = new Theme({
      name,
      description,
      supervisorId,
    });

    const theme = await newTheme.save();
    res.status(201).json(theme);
  } catch (error) {
    next(error);
  }
};

// Create a task and assign it to interns
export const createTask = async (req, res, next) => {
  try {
    const { title, description, themeId, assignedTo, dueDate } = req.body;

    const newTask = new Task({
      title,
      description,
      themeId,
      assignedTo, // assignedTo should be an array of user IDs
      dueDate,
    });

    const task = await newTask.save();
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// Review a task (approve or reject) and add feedback
export const reviewTask = async (req, res, next) => {
  try {
    const taskId = req.params.id;
    const { status, feedback } = req.body; // status should be 'approved' or 'rejected'

    const task = await Task.findByIdAndUpdate(
      taskId,
      {
        status,
        feedback,
      },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// Justify or not justify an absence
export const justifyAttendance = async (req, res, next) => {
  try {
    const attendanceId = req.params.attendanceId;
    const { status } = req.body; // status should be 'absent_justified' or 'absent_unjustified'

    const attendance = await Attendance.findByIdAndUpdate(
      attendanceId,
      {
        status,
      },
      { new: true }
    );

    if (!attendance) {
      return res.status(404).json({ message: 'Attendance record not found' });
    }

    res.status(200).json(attendance);
  } catch (error) {
    next(error);
  }
};