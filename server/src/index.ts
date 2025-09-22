import express from "express";
import dotenv from "dotenv";
import http from "http";
import jwt from "jsonwebtoken";
import { Server, Socket } from "socket.io";
import authRouter from "./routes/auth.routes";
dotenv.config();

const router = authRouter;
const PORT = process.env.port;
const app = express();
const HTTPServer = http.createServer(app);
const io = new Server(HTTPServer, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"],
    },
});

// //middleware
// io.use((socket: Socket, next) => {
//     const token = socket.handshake.auth.token;
//     if (!token) {
//         return next(new Error("failed"));
//     }
//     const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
//     socket.data.user = decoded;
//     next();
// });

io.on("connection", (socket: Socket) => {
    console.log("Id: ", socket.id);
    socket.on("message", (msg) => {
        console.log("Message: ", msg);
        io.emit("server-message", { msg: "hello from server" });
    });
});

app.use("/auth", router);

HTTPServer.listen(PORT, () => console.log(`Server connected to ${PORT}`));
