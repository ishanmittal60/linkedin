import express from 'express';
import { getUserProfile, searchUsers } from '../controllers/userController.js';

const router = express.Router();

/**
 * User Routes
 */

// Public routes
router.get('/search', searchUsers);
router.get('/:id', getUserProfile);

export default router;
