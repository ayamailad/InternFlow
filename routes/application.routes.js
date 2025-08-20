import express from 'express';
import { submitApplication, getMyApplicationStatus } from '../controllers/application.controller.js';
import { authenticate, checkRole } from '/home/user/test/middleware/auth.middleware.js';

const router = express.Router();

// @route   POST /api/applications
// @desc    Submit a new application
// @access  Private
router.post('/', authenticate, submitApplication);

// @route   GET /api/applications/my-status
// @desc    Get the current user's application status (for interns)
// @access  Private (Intern only)
router.get('/my-status', authenticate, checkRole('intern'), getMyApplicationStatus);

export default router;