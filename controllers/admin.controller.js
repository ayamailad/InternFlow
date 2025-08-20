import Application from '/home/user/test/models/application.model.js'; // Update path if necessary
import User from '/home/user/test/models/user.model.js'; // Update path if necessary
import Internship from '/home/user/test/models/internship.model.js'; // Update path if necessary
import bcrypt from 'bcryptjs';

// Get all applications (Admin only)
export const getAllApplications = async (req, res, next) => {
  try {
    const applications = await Application.find().populate('userId', 'fullName email');
    res.status(200).json({ success: true, data: applications });
  } catch (error) {
    next(error);
  }
}

// Review an application (Admin only)
export const reviewApplication = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
 return res.status(404).json({ success: false, error: 'Application not found' });
    }

    const { status } = req.body;

    if (status !== 'accepted' && status !== 'rejected') {
      return res.status(400).json({ success: false, error: 'Invalid status' });
    }

    application.status = status;
    await application.save();

    // If application is accepted, update user role and create internship entry
    if (status === 'accepted') {
      const user = await User.findById(application.userId);
      if (user) {
        user.role = 'intern';
        await user.save();

        const newInternship = new Internship({
          internId: user._id,
          startDate: new Date(), // Or set based on application data
          endDate: new Date(new Date().setMonth(new Date().getMonth() + application.duration)), // Or set based on application data
        });
        await newInternship.save();
      }
    }

    res.status(200).json({ success: true, data: application });
  } catch (error) {
    next(error);
  }
}

// Get all users (Admin only)
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

// Create a new user (Admin only)
export const createUser = async (req, res, next) => {
  try {
    const { fullName, email, password, cin, phone, role } = req.body;

    // Password hashing should ideally be done in the User model's pre-save hook
    // For this example, we'll do it here for simplicity.
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      cin,
      phone,
      role,
    });

    res.status(201).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
}

// Get a single user by ID (Admin only)
export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password'); // Exclude password

    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    // Handle potential invalid ID format errors
    next(error);
  }
}

// Update a user (Admin only)
export const updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true, // Ensure validators are run on update
    }).select('-password'); // Exclude password

    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
}

// Delete a user (Admin only)
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
}

// Assign a supervisor to an internship (Admin only)
export const assignSupervisor = async (req, res, next) => {
  try {
    const internship = await Internship.findById(req.params.internshipId);

    if (!internship) {
      return res.status(404).json({ success: false, error: 'Internship not found' });
    }

    const { supervisorId } = req.body;

    const supervisor = await User.findById(supervisorId);

    if (!supervisor || supervisor.role !== 'supervisor') {
 return res.status(400).json({ success: false, error: 'Invalid supervisor ID or user is not a supervisor' });
    }

    internship.supervisorId = supervisorId;
    await internship.save();

    res.status(200).json({ success: true, data: internship });
  } catch (error) {
    next(error);
  }
}