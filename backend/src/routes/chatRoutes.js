const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const { authMiddleware } = require('../middlewares/authMiddleware');

router.post('/conversation', authMiddleware, chatController.createConversation);
router.get('/conversations', authMiddleware, chatController.getConversations);
router.get('/unread', authMiddleware, chatController.getUnreadCount);
router.post('/message', authMiddleware, chatController.sendMessage);
router.get('/messages/:conversation_id', authMiddleware, chatController.getMessages);
router.patch('/messages/:conversation_id/read', authMiddleware, chatController.markAsRead);

module.exports = router;
