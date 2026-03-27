const express = require('express');
const router = express.Router();
const instructorController = require('../controllers/instructorController');
const { authenticateToken, requireRole } = require('../middlewares/auth');

router.post('/courses', authenticateToken, requireRole('INSTRUCTOR'), instructorController.createCourse);
router.post('/courses/:courseId/modules', authenticateToken, requireRole('INSTRUCTOR'), instructorController.addModule);

module.exports = router;
