const asyncHandler = require('express-async-handler');
const { User } = require('../models/userModel');
const { Chat } = require('../models/chatVictimModel');
const { Emergency } = require('../models/emergencyModel');

// Add a chat message
const addChats = asyncHandler(async (req, res) => {
  const { senderId, receiverId, text, emergId } = req.body;

  // Validate required fields
  if (!senderId || !receiverId || !text || !emergId) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sender = await User.findById(senderId);
  const receiver = await User.findById(receiverId);
  const emerg = await Emergency.findById(emergId);

  if (!sender) return res.status(404).json({ message: "Sender not found" });
  if (!receiver) return res.status(404).json({ message: "Receiver not found" });
  if (!emerg) return res.status(404).json({ message: "Emergency not found" });

  const newChat = await Chat.create({
    sender: senderId,
    receiver: receiverId,
    textChat: text,
    emergency: emergId,
  });

  res.status(201).json({
    message: "Message sent successfully",
    chat: newChat,
  });
});

// Get all chats for a receiver in an emergency
const getChats = asyncHandler(async (req, res) => {
  const { id: receiver, emerg } = req.params;

  const chats = await Chat.find({ receiver, emergency: emerg })
    .populate("sender", "name email")  // populate sender details
    .populate("receiver", "name email") // populate receiver details
    .sort({ createdAt: 1 }); // sort by oldest first

  if (!chats || chats.length === 0) {
    return res.status(200).json([]); // return empty array instead of 204 with JSON
  }

  res.status(200).json(chats);
});

module.exports = { addChats, getChats };
