// /home/user/test/controllers/intern.controller.js
import Internship from '/home/user/test/models/internship.model.js';
import Task from '/home/user/test/models/task.model.js';
import Attendance from '/home/user/test/models/attendance.model.js';

// @desc    Get intern dashboard information
// @route   GET /api/intern/dashboard
// @access  Private (Intern)
export const getDashboard = async (req, res, next) => {
  try {
    const internId = req.user.id;
    
    // Find the intern's internship
    const internship = await Internship.findOne({
      internId
    }).populate('themeId supervisorId');

    if (!internship) {
      return res.status(404).json({
        success: false,
        error: 'Internship not found for this user',
      });
    }

    // Find tasks related to the intern's theme and assigned to the intern
    const tasks = await Task.find({
      themeId: internship.themeId,
      assignedTo: internId
    });

    res.status(200).json({
      success: true,
      data: {
        internship,
        tasks
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Check in for attendance
// @route   POST /api/intern/attendance/check-in
// @access  Private (Intern)
export const checkInAttendance = async (req, res, next) => {
  try {
    const internId = req.user.id;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if attendance has already been recorded for today
    const existingAttendance = await Attendance.findOne({
      internId,
      date: today
    });

    if (existingAttendance) {
      return res.status(400).json({
        success: false,
        error: 'Attendance already recorded for today',
      });
    }

    const attendance = await Attendance.create({
      internId,
      date: today,
      status: 'present'
    });

    res.status(201).json({
      success: true,
      data: attendance,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Submit a task
// @route   PUT /api/intern/tasks/:id/submit
// @access  Private (Intern)
export const submitTask = async (req, res, next) => {
  try {
    const taskId = req.params.id;
    const internId = req.user.id;
    // Assuming task submission might involve uploading a file or providing a link
    // For now, we just update the status. File upload logic will be integrated later.
    const {
      submissionDetails
    } = req.body; // Placeholder for submission details

    let task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    // Ensure the intern is assigned to this task
    if (!task.assignedTo.includes(internId)) {
      return res.status(403).json({
        success: false,
        error: 'You are not assigned to this task',
      });
    }

    // Update task status to submitted
    task.status = 'submitted';
    // Optionally, save submission details if applicable
    // task.submissionDetails = submissionDetails;

    await task.save();

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Upload final report
// @route   POST /api/intern/report/upload
// @access  Private (Intern)
export const uploadFinalReport = async (req, res, next) => {
  try {
    const internId = req.user.id;
    // This controller will need to be updated to handle the file upload using multer
    // For now, we'll assume the report URL is provided in the request body as a placeholder
    const {
      reportUrl
    } = req.body;

    const internship = await Internship.findOne({
      internId
    });

    if (!internship) {
      return res.status(404).json({
        success: false,
        error: 'Internship not found for this user',
      });
    }

    // Update the internship with the final report URL
    internship.finalReportUrl = reportUrl;
    await internship.save();

    res.status(200).json({
      success: true,
      data: internship,
    });
  } catch (err) {
    next(err);
  }
};