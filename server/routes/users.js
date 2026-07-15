const router = require('express').Router();
const auth   = require('../middleware/auth');
const admin  = require('../middleware/admin');
const ctrl   = require('../controllers/userController');
const upload = require('../config/multer');

router.get('/profile',  auth, ctrl.getProfile);
router.put('/profile',  auth, upload.fields([{ name: 'resume', maxCount: 1 }, { name: 'avatar', maxCount: 1 }]), ctrl.updateProfile);
router.get('/',         auth, admin, ctrl.getAllUsers);

module.exports = router;
