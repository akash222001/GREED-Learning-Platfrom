const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticateToken, requireRole } = require('../middlewares/auth');

router.get('/users', authenticateToken, requireRole('ADMIN'), adminController.getUsers);

module.exports = router;
