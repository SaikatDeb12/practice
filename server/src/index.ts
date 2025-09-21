import express from "express";
import dotenv from "dotenv";
import http from "http";
import jwt from "jsonwebtoken";
import { Server, Socket } from "socket.io";
dotenv.config();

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

HTTPServer.listen(PORT, () => console.log(`Server connected to ${PORT}`));

// import express from "express";
// import dotenv from "dotenv";
// import http from "http";
// import { Server, Socket } from "socket.io";
// import jwt from "jsonwebtoken";
// dotenv.config();
//
// const PORT = process.env.PORT;
// const app = express();
// const HTTPServer = http.createServer(app);
// const io = new Server(HTTPServer, {
//     cors: {
//         origin: "*",
//         methods: ["GET", "POST"],
//     },
// });
//
// io.use((socket: Socket, next) => {
//     const token = socket.handshake.auth.token;
//     if (!token) {
//         return next(new Error("Failed authentication"));
//     }
//
//     const decoded = jwt.verify(token, process.env.SECRET as string);
//     socket.data.user = decoded;
//     next();
// });
//
// io.on("connection", (socket: Socket) => {
//     console.log(`connected to id: ${socket.id}`);
//     socket.on("message", (msg) => {
//         console.log("received: ", msg);
//         io.emit("server-message", { message: msg, details: socket.data.user });
//     });
//
//     socket.on("disconnect", () => console.log("User disconnected!"));
// });
//
// HTTPServer.listen(PORT, () => console.log(`Server connected at PORT: ${PORT}`));
