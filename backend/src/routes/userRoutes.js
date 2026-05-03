const express = require('express');
const router = express.Router();
const { registerUser } = require('../controllers/userControllers.js');
const { validateRegister } = require('../middleware/validatorMiddleware.js');

// Memetakan POST request ke fungsi registerUser di controller
router.post('/register', validateRegister, registerUser);

module.exports = router;