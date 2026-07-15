/**
 * Seed script – creates an admin account + 8 sample jobs
 * Usage:  node server/seed.js
 */
require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/job-portal';

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('✅  Connected to MongoDB');

  // Load models after connection
  const User        = require('./models/User');
  const Job         = require('./models/Job');
  const Application = require('./models/Application');

  // ── Wipe existing data ──
  await Promise.all([User.deleteMany(), Job.deleteMany(), Application.deleteMany()]);
  console.log('🗑️   Cleared existing data');

  // ── Admin account ──
  const adminPwd = await bcrypt.hash('admin123', 12);
  const admin = await User.create({
    name:     'HR Admin',
    email:    'admin@jobportal.com',
    password: adminPwd,
    role:     'admin',
  });
  console.log('👤  Admin created  →  admin@jobportal.com  /  admin123');

  // ── Sample user ──
  const userPwd = await bcrypt.hash('user123', 12);
  await User.create({
    name:      'Ali Khan',
    email:     'ali@example.com',
    password:  userPwd,
    role:      'user',
    phone:     '+92 300 1234567',
    skills:    ['React', 'Node.js', 'MongoDB'],
    education: 'B.Sc Computer Science, FAST NUCES, 2022',
  });
  console.log('👤  Sample user    →  ali@example.com  /  user123');

  // ── Sample jobs ──
  const JOBS = [
    {
      title:       'Senior React Developer',
      company:     'TechCorp Solutions',
      location:    'Lahore',
      salary:      180000,
      type:        'Full-time',
      description: 'We are looking for an experienced React developer to join our product team.\n\nYou will be responsible for building high-quality, scalable web applications and collaborating closely with our design and backend teams.\n\nResponsibilities:\n• Develop new user-facing features using React.js\n• Build reusable components and libraries\n• Optimize components for maximum performance\n• Collaborate with the backend team on API integration',
      requirements:'• 3+ years of experience with React.js\n• Strong proficiency in JavaScript, HTML, CSS\n• Experience with Redux or similar state management\n• Familiarity with REST APIs and GraphQL\n• Bachelor\'s degree in Computer Science or related field',
    },
    {
      title:       'Python Backend Engineer',
      company:     'DataStream PK',
      location:    'Islamabad',
      salary:      160000,
      type:        'Full-time',
      description: 'DataStream is hiring a Python backend engineer to build and scale our data processing platform.\n\nYou will design APIs, optimize database queries, and work on our machine learning pipeline infrastructure.',
      requirements:'• 2+ years with Python (Django or FastAPI)\n• PostgreSQL / MongoDB experience\n• Knowledge of Docker and CI/CD pipelines\n• Familiarity with AWS or GCP',
    },
    {
      title:       'Mobile App Developer (Flutter)',
      company:     'AppNation',
      location:    'Karachi',
      salary:      140000,
      type:        'Full-time',
      description: 'Join AppNation and build beautiful cross-platform mobile applications used by millions of users across Pakistan.\n\nYou will work on both iOS and Android apps using Flutter and Dart.',
      requirements:'• 2+ years of Flutter / Dart experience\n• Published apps on Play Store or App Store\n• Experience with Firebase\n• Knowledge of state management (Provider, Riverpod, or BLoC)',
    },
    {
      title:       'DevOps Engineer',
      company:     'CloudPak Ltd',
      location:    'Remote',
      salary:      200000,
      type:        'Remote',
      description: 'CloudPak is looking for a DevOps engineer to manage our cloud infrastructure and implement best practices for deployment, monitoring, and security.',
      requirements:'• 3+ years in DevOps or SRE role\n• Strong knowledge of AWS / Azure / GCP\n• Experience with Kubernetes and Helm\n• Proficient with Terraform, Ansible\n• Excellent scripting skills (Bash, Python)',
    },
    {
      title:       'UI/UX Designer',
      company:     'PixelForge Studio',
      location:    'Lahore',
      salary:      120000,
      type:        'Full-time',
      description: 'We need a creative UI/UX designer who can craft exceptional user experiences for our SaaS products. You will own the design process from wireframes to final handoff.',
      requirements:'• Portfolio demonstrating product design skills\n• Proficient in Figma\n• Understanding of design systems\n• Experience with user research and usability testing',
    },
    {
      title:       'Node.js Backend Developer',
      company:     'E-Commerce Hub',
      location:    'Karachi',
      salary:      130000,
      type:        'Full-time',
      description: 'E-Commerce Hub is growing fast and we need a Node.js developer to help us scale our platform to millions of transactions per day.\n\nYou will build microservices, optimize APIs, and work with our data team.',
      requirements:'• 2+ years with Node.js and Express\n• MongoDB or PostgreSQL experience\n• Understanding of microservices architecture\n• Knowledge of JWT, OAuth',
    },
    {
      title:       'Data Analyst',
      company:     'InsightMetrics',
      location:    'Islamabad',
      salary:      110000,
      type:        'Full-time',
      description: 'InsightMetrics is seeking a data analyst to transform raw data into actionable business insights. You will work with stakeholders across marketing, sales, and operations.',
      requirements:'• Proficient in SQL and Python (Pandas, NumPy)\n• Experience with Power BI or Tableau\n• Strong analytical and communication skills\n• Bachelor\'s degree in Statistics, Math, or CS',
    },
    {
      title:       'Freelance Content Writer',
      company:     'ContentBoost Agency',
      location:    'Remote',
      salary:      50000,
      type:        'Contract',
      description: 'We need talented content writers to produce SEO-optimised blog posts, product descriptions, and social media content for our clients across various industries.',
      requirements:'• Excellent written English\n• Experience with SEO best practices\n• Ability to deliver content on tight deadlines\n• Knowledge of WordPress is a plus',
    },
  ];

  for (const j of JOBS) {
    await Job.create({ ...j, createdBy: admin._id });
  }
  console.log(`💼  Created ${JOBS.length} sample jobs`);

  console.log('\n✨  Seeding complete!\n');
  console.log('  Admin login →  admin@jobportal.com  /  admin123');
  console.log('  User login  →  ali@example.com      /  user123\n');
  await mongoose.disconnect();
}

seed().catch(err => { console.error('Seed error:', err); process.exit(1); });
