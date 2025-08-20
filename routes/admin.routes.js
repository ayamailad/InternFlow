import express from 'express';
import { authenticate, checkRole } from '../middleware/auth.middleware.js';
import {
    getAllApplications,
    reviewApplication,
    getAllUsers,
    createUser,
    updateUser,
    getUserById,
    deleteUser,
    assignSupervisor
} from '../controllers/admin.controller.js';

const router = express.Router();

// Protect all admin routes and restrict to 'admin' role
router.use(authenticate);
router.use(checkRole('admin'));

// Application routes
router.get('/applications', getAllApplications);
router.put('/applications/:id/review', reviewApplication);

// User CRUD routes
router.route('/users')
    .get(getAllUsers)
    .post(createUser);

router.route('/users/:id')
    .put(updateUser)
    .delete(deleteUser);

// Internship routes
router.put('/internships/:internshipId/assign-supervisor', assignSupervisor);

export default router;