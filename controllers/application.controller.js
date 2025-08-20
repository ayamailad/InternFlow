import Application from '../models/application.model.js';
import User from '../models/user.model.js';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

// For ES modules, we need to create __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Multer setup for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // You might want to categorize uploads, e.g., by user ID or application ID
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

// @desc    Submit a new application
// @route   POST /api/applications
// @access  Private
export const submitApplication = [upload.fields([
        { name: 'cv', maxCount: 1 },
        { name: 'coverLetter', maxCount: 1 },
        { name: 'internshipAgreement', maxCount: 1 }
    ]),
    async (req, res, next) => {
        try {
            const { duration } = req.body;
            const userId = req.user._id; // Assuming user is attached to req by auth middleware

            // Check if the user is a candidate
            if (req.user.role !== 'candidate') {
                return res.status(403).json({ message: 'Only candidates can submit applications' });
            }

            // Check if the user has already submitted an application
            const existingApplication = await Application.findOne({ userId });
            if (existingApplication) {
                return res.status(400).json({ message: 'You have already submitted an application' });
            }

            // Check if all required files are uploaded
            if (!req.files || !req.files.cv || !req.files.coverLetter || !req.files.internshipAgreement) {
                return res.status(400).json({ message: 'All three files (CV, Cover Letter, Internship Agreement) are required.' });
            }

            const application = new Application({
                userId: userId,
                duration: duration,
                cvUrl: req.files.cv[0].path,
                coverLetterUrl: req.files.coverLetter[0].path,
                internshipAgreementUrl: req.files.internshipAgreement[0].path,
            });

            await application.save();

            res.status(201).json({ message: 'Application submitted successfully', application });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Server Error', error: error.message });
        }
    }
];

// @desc    Get authenticated intern's application status
// @route   GET /api/applications/my-status
// @access  Private (Intern only)
export const getMyApplicationStatus = async (req, res, next) => {
    try {
        const userId = req.user._id; // Assuming user is attached to req by auth middleware

        const application = await Application.findOne({ userId }).populate('userId', 'fullName email');

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        res.status(200).json(application);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};