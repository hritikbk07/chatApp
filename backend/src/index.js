import { createServer } from "http";
import { Server as SocketIOServer } from "socket.io";
import { app } from "./app.js";
import dotenv from "dotenv";
import connectDB from "./db/index.js";
import { Message } from "./models/message.model.js";
import { User } from "./models/user.model.js";

dotenv.config({
  path: "./.env",
});

const PORT = process.env.PORT || 3001;

const httpServer = createServer(app);

const io = new SocketIOServer(httpServer, {
  cors: {
    origin: ["http://localhost:3000", "http://localhost:5173"],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("New client connected", socket.id);

  socket.on("chat:message", async ({ userId, content }) => {
    try {
      if (!userId || !content) return;

      const user = await User.findById(userId);
      if (!user) return;

      const message = await Message.create({
        sender: user._id,
        content,
      });

      const populated = await message.populate("sender", "username email role");

      io.emit("chat:message", populated);

      const [totalUsers, totalMessages] = await Promise.all([
        User.countDocuments(),
        Message.countDocuments(),
      ]);

      io.emit("stats:update", { totalUsers, totalMessages });
    } catch (error) {
      console.error("Error handling chat:message", error);
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected", socket.id);
  });
});

connectDB()
  .then(() => {
    httpServer.listen(PORT, () => {
      console.log(`App is listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Database connection failed", err);
  });

export { io };
