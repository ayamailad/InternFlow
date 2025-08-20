import express from 'express';
const router = express.Router();
import { register, login, getMe } from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.middleware.js'; // Changed from protect to authenticate

// @route POST /api/auth/register
// @desc Register user
// @access Public
router.post('/register', register);

// @route POST /api/auth/login
// @desc Authenticate user & get token
// @access Public
router.post('/login', login);

// @route GET /api/auth/me
// @desc Get user data
// @access Private
router.get('/me', authenticate, getMe); // Changed from protect to authenticate

export default router;