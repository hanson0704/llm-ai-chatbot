import { GoogleGenerativeAI } from '@google/generative-ai';
import Conversation from '../models/Conversation.js';
import Message from '../models/Message.js';

// @desc    Send a message to Gemini and get a response
// @route   POST /api/chat
// @access  Private
export const generateChatResponse = async (req, res) => {
    try {
        const { prompt, conversationId } = req.body;

        if (!prompt) {
            return res.status(400).json({ message: "Please provide a prompt" });
        }

        // 1. Initialize Gemini API
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // 2. Generate response from Gemini
        const result = await model.generateContent(prompt);
        const aiResponseText = result.response.text();

        // 3. Handle Database saving
        let currentConversation;
        if (conversationId) {
            currentConversation = await Conversation.findById(conversationId);
        } else {
            // Create a new conversation if one doesn't exist
            currentConversation = await Conversation.create({
                userId: req.user._id, // req.user is set by the authMiddleware
                title: prompt.substring(0, 30) + '...' // Use the first few chars as title
            });
        }

        // Save User Message
        await Message.create({
            conversationId: currentConversation._id,
            sender: 'user',
            text: prompt
        });

        // Save AI Message
        const aiMessage = await Message.create({
            conversationId: currentConversation._id,
            sender: 'ai',
            text: aiResponseText
        });

        // 4. Send the response back to the frontend
        res.status(200).json({
            conversationId: currentConversation._id,
            message: aiMessage
        });

    } catch (error) {
        console.error('Chat generation error:', error);
        res.status(500).json({ message: 'Failed to generate chat response' });
    }
};

// @desc    Get all conversations for a user
// @route   GET /api/chat/conversations
// @access  Private
export const getUserConversations = async (req, res) => {
    try {
        const conversations = await Conversation.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json(conversations);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch conversations' });
    }
};

// @desc    Get messages for a specific conversation
// @route   GET /api/chat/conversations/:id
// @access  Private
export const getConversationMessages = async (req, res) => {
    try {
        const messages = await Message.find({ conversationId: req.params.id }).sort({ createdAt: 1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch messages' });
    }
};
