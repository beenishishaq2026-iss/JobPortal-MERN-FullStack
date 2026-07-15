const Application = require('../models/Application');
const Job         = require('../models/Job');

// POST /api/applications  (user – apply for a job)
exports.apply = async (req, res) => {
  try {
    const { jobId } = req.body;
    if (!jobId) return res.status(400).json({ error: 'jobId required' });

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    const existing = await Application.findOne({ userId: req.user.id, jobId });
    if (existing) return res.status(409).json({ error: 'Already applied to this job' });

    const app = await Application.create({ userId: req.user.id, jobId });
    res.status(201).json(app);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/applications/my  (user – my applications)
exports.myApplications = async (req, res) => {
  try {
    const apps = await Application.find({ userId: req.user.id })
      .populate('jobId', 'title company location salary type')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/applications/job/:jobId  (admin – applicants for a job)
exports.jobApplicants = async (req, res) => {
  try {
    const apps = await Application.find({ jobId: req.params.jobId })
      .populate('userId', 'name email phone skills')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH /api/applications/:id/status  (admin – update status)
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['Pending', 'Interview Scheduled', 'Approved', 'Rejected'];
    if (!allowed.includes(status))
      return res.status(400).json({ error: 'Invalid status' });

    const app = await Application.findByIdAndUpdate(
      req.params.id, { status }, { new: true }
    );
    if (!app) return res.status(404).json({ error: 'Application not found' });
    res.json(app);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/applications/stats  (admin – overview numbers)
exports.adminStats = async (req, res) => {
  try {
    const Job  = require('../models/Job');
    const User = require('../models/User');
    const [totalJobs, totalUsers, totalApps, pending] = await Promise.all([
      Job.countDocuments(),
      User.countDocuments({ role: 'user' }),
      Application.countDocuments(),
      Application.countDocuments({ status: 'Pending' }),
    ]);
    res.json({ totalJobs, totalUsers, totalApps, pending });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
