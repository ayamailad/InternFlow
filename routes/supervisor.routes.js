import express from 'express';
const router = express.Router();
import { authenticate, checkRole } from '/home/user/test/middleware/auth.middleware.js';
import * as supervisorController from '/home/user/test/controllers/supervisor.controller.js';

// Protect all supervisor routes with authentication and checkRole middleware
router.use(authenticate);
router.use(checkRole('supervisor'));

router.get('/interns', supervisorController.getAssignedInterns);
router.post('/themes', supervisorController.createTheme);
router.post('/tasks', supervisorController.createTask);
router.put('/tasks/:id/review', supervisorController.reviewTask);
router.put('/attendance/:attendanceId/justify', supervisorController.justifyAttendance);

export default router;