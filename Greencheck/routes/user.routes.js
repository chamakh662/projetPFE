const express = require('express');
const router = express.Router();
const { getAllUsers, getUserById, updateUser, deleteUser } = require('../controllers/user.controller');
const protect = require('../middlewares/auth.middleware');
const permit = require('../middlewares/role.middleware');

// Admin only
router.get('/', protect, permit('administrateur'), getAllUsers);
router.delete('/:id', protect, permit('administrateur'), deleteUser);

// Admin or owner (check inside controller)
router.get('/:id', protect, getUserById);
router.put('/:id', protect, updateUser);

module.exports = router;