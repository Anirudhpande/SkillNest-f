const Chat = require('../models/chatModel');

const createConversation = async (buyerId, sellerId, serviceId) => {
    return await Chat.createConversation(buyerId, sellerId, serviceId);
};

const sendMessage = async (conversationId, senderId, messageText, messageType) => {
    return await Chat.createMessage(conversationId, senderId, messageText, messageType);
};

const getMessages = async (conversationId) => {
    return await Chat.getMessagesByConversation(conversationId);
};

const markMessagesAsRead = async (conversationId, userId) => {
    return await Chat.markAsRead(conversationId, userId);
};

const getUserConversations = async (userId) => {
    return await Chat.getUserConversations(userId);
};

const getUnreadCount = async (userId) => {
    return await Chat.getUnreadCount(userId);
};

module.exports = {
    createConversation,
    sendMessage,
    getMessages,
    markMessagesAsRead,
    getUserConversations,
    getUnreadCount
};
