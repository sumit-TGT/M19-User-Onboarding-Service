const express = require('express');
const router = express.Router();
const { registerBusiness, verifyEmail } = require('../controllers/authController');

/**
 * @route   POST /api/v1/auth/register
 * @desc    Register a new business and send verification email
 * @access  Public
 */
router.post('/register', registerBusiness);

/**
 * @route   GET /api/v1/auth/verify-email
 * @desc    Verify email with token
 * @access  Public
 */
router.get('/verify-email', verifyEmail);

module.exports = router;
