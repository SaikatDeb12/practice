import { z } from "zod";
import { Request, Response } from "express";

const signupSchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string(),
});
export const handleSignUp = (req: Request, res: Response) => {
    const body = req.body;
    const { success, data, error } = signupSchema.safeParse(body);
    if (!success) {
        res.status(401).json({ msg: error.message });
        return;
    }

    const { name, email, password } = data;
};

const signInSchema = z.object({
    email: z.email(),
    password: z.string(),
});

export const handleSignIn = (req: Request, res: Response) => {
    const body = req.body();
    const { success, data, error } = signInSchema.safeParse(body);
    if (!success) {
        res.status(401).json({ msg: error.message });
        return;
    }

    const { email, password } = data;
};
