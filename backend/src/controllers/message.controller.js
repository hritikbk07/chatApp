import { Message } from "../models/message.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandlers.js";

const getMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find()
    .sort({ createdAt: 1 })
    .populate("sender", "username email role");

  return res.status(200).json(new ApiResponse(200, messages));
});

export { getMessages };
