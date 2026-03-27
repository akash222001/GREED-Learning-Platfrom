const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { authenticateToken, requireRole } = require('../middlewares/auth');

router.post('/:courseId/enroll', authenticateToken, requireRole('STUDENT'), studentController.enrollInCourse);
router.post('/:courseId/modules/:moduleId/complete', authenticateToken, requireRole('STUDENT'), studentController.completeModule);

module.exports = router;
