const Job = require('../models/Job');

// GET /api/jobs  (public – search by title/location)
exports.getJobs = async (req, res) => {
  try {
    const { q, location, type } = req.query;
    const filter = {};
    if (q)        filter.title    = { $regex: q,        $options: 'i' };
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (type)     filter.type     = type;

    const jobs = await Job.find(filter)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/jobs/:id  (public)
exports.getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('createdBy', 'name email');
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/jobs  (admin only)
exports.createJob = async (req, res) => {
  try {
    const { title, company, location, salary, description, requirements, type } = req.body;
    const job = await Job.create({
      title, company, location, salary, description, requirements, type,
      createdBy: req.user.id,
    });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/jobs/:id  (admin only)
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/jobs/:id  (admin only)
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json({ message: 'Job deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
