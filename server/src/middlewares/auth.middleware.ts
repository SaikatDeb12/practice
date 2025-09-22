import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

declare global {
    namespace Express {
        interface Request {
            userId: string;
        }
    }
}

interface JWTPayload {
    userId: string;
}

export const authMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const token = req.header("Authorization")?.split(" ")[1];
        if (!token) {
            res.status(404).json({ msg: "Token not found" });
            return;
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET as string,
        ) as JWTPayload;
        if (!decoded) {
            res.status(401).json({ msg: "Unauthorized User" });
            return;
        }
        req.userId = decoded.userId;
        next();
    } catch (err) {
        console.log("Error: ", err);
        res.status(500).json({ msg: "Internal Server Error " });
    }
};
