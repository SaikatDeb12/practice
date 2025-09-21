import express from "express";
import { handleSignIn, handleSignUp } from "../controllers/auth.controller";

const authRouter = express.Router();
authRouter.post("/signin", handleSignIn);
authRouter.post("/signup", handleSignUp);

export default authRouter;
