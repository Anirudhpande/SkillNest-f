const chatService = require('../services/chatService');

const createConversation = async (req, res) => {
    try {
        const { seller_id, service_id } = req.body;
        const conversation = await chatService.createConversation(req.user.id, seller_id, service_id);
        res.status(201).json({
            success: true,
            data: conversation
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const sendMessage = async (req, res) => {
    try {
        const { conversation_id, message_text, message_type } = req.body;
        const message = await chatService.sendMessage(conversation_id, req.user.id, message_text, message_type);
        res.status(201).json({
            success: true,
            data: message
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getMessages = async (req, res) => {
    try {
        const messages = await chatService.getMessages(req.params.conversation_id);
        res.status(200).json({
            success: true,
            data: messages
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const markAsRead = async (req, res) => {
    try {
        await chatService.markMessagesAsRead(req.params.conversation_id, req.user.id);
        res.status(200).json({
            success: true,
            message: 'Messages marked as read'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getConversations = async (req, res) => {
    try {
        const conversations = await chatService.getUserConversations(req.user.id);
        res.status(200).json({
            success: true,
            data: conversations
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getUnreadCount = async (req, res) => {
    try {
        const count = await chatService.getUnreadCount(req.user.id);
        res.status(200).json({
            success: true,
            data: { count }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createConversation,
    sendMessage,
    getMessages,
    markAsRead,
    getConversations,
    getUnreadCount
};
