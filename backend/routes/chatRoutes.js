import express from 'express';
import { generateChatResponse, getUserConversations, getConversationMessages } from '../controllers/chatController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply the 'protect' middleware to all routes in this file
router.use(protect);

router.post('/', generateChatResponse);
router.get('/conversations', getUserConversations);
router.get('/conversations/:id', getConversationMessages);

export default router;
