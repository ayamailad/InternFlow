import express from 'express';
import { authenticate, checkRole } from '/home/user/test/middleware/auth.middleware.js'; // Updated path
const router = express.Router();

// Protect all intern routes with authentication and 'intern' role check
router.use(authenticate);
router.use(checkRole('intern'));

// GET intern dashboard
import { getDashboard, checkInAttendance, submitTask, uploadFinalReport } from '/home/user/test/controllers/intern.controller.js'; // Updated import name
router.get('/dashboard', getDashboard);

// POST intern attendance check-in
router.post('/attendance/check-in', checkInAttendance);

// PUT submit a task
router.put('/tasks/:id/submit', submitTask);

// POST upload final report
router.post('/report/upload', uploadFinalReport);

export default router;