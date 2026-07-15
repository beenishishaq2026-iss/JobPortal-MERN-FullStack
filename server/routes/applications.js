const router = require('express').Router();
const auth   = require('../middleware/auth');
const admin  = require('../middleware/admin');
const ctrl   = require('../controllers/applicationController');

router.post('/',                     auth,        ctrl.apply);
router.get('/my',                    auth,        ctrl.myApplications);
router.get('/stats',                 auth, admin, ctrl.adminStats);
router.get('/job/:jobId',            auth, admin, ctrl.jobApplicants);
router.patch('/:id/status',          auth, admin, ctrl.updateStatus);

module.exports = router;
