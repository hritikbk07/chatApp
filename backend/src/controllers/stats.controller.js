import { User } from "../models/user.model.js";
import { Message } from "../models/message.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandlers.js";

const getStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalMessages] = await Promise.all([
    User.countDocuments(),
    Message.countDocuments(),
  ]);

  res
    .status(200)
    .json(new ApiResponse(200, { totalUsers, totalMessages }));
});

export { getStats };
