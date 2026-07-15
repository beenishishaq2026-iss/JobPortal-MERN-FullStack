const router = require('express').Router();
const auth   = require('../middleware/auth');
const admin  = require('../middleware/admin');
const ctrl   = require('../controllers/jobController');

router.get('/',     ctrl.getJobs);
router.get('/:id',  ctrl.getJob);
router.post('/',    auth, admin, ctrl.createJob);
router.put('/:id',  auth, admin, ctrl.updateJob);
router.delete('/:id', auth, admin, ctrl.deleteJob);

module.exports = router;
