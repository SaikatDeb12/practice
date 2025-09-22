import { z } from "zod";
import { Request, Response } from "express";
import { UserModel } from "../models/auth.model";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const signupSchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string(),
});

export const handleSignUp = async (req: Request, res: Response) => {
    try {
        const body = req.body;
        const { success, data, error } = signupSchema.safeParse(body);
        if (!success) {
            res.status(401).json({ msg: error.message });
            return;
        }

        const { name, email, password } = data;

        let user = await UserModel.findOne({ email });
        if (user) {
            res.status(400).json("User already exists");
            return;
        }

        const hashedPassword = bcrypt.hash(password, 12);
        user = await UserModel.create({
            name: name,
            email: email,
            password: hashedPassword,
        });

        const payload = user._id;
        const token = jwt.sign({ payload }, process.env.JWT_SECRET as string);
        res.status(200).json({ token: token });
    } catch {
        res.status(500).json({ msg: "Internal Server Error" });
    }
};

const signInSchema = z.object({
    email: z.email(),
    password: z.string(),
});

export const handleSignIn = async (req: Request, res: Response) => {
    try {
        const body = req.body;
        const { success, error, data } = signInSchema.safeParse(body);
        if (!success) {
            res.status(401).json({ msg: error.message });
            return;
        }

        const { email, password } = data;
        const user = await UserModel.findOne({ email });
        if (!user) {
            res.status(404).json({ msg: "User not found" });
            return;
        }

        const isMatch = bcrypt.compare(password, user.password);
        if (!isMatch) {
            res.status(401).json({ msg: "Unauthorized User" });
            return;
        }
    } catch {
        res.status(500).json({ msg: "Internal Server Error" });
    }
};
