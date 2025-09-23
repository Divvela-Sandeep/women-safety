const mongoose = require("mongoose");

const ChatSchema = mongoose.Schema(
  {
    sender: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true
    },
    receiver: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true
    },
    textChat: {
      type: String,
      required: [true, "Message is required"]
    },
    emergency: {
      type: mongoose.Types.ObjectId,
      ref: "Emergency"
    }
  },
  { timestamps: true } // automatically adds createdAt & updatedAt
);

const Chat = mongoose.model("Chat", ChatSchema);
module.exports = { Chat };
