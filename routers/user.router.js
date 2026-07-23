import express from "express";
import { createUser, loginUser, forgotPassword,resetPassword, getAllUsers, updateUser, deleteUser} from "../controllers/user.controller";

const userRouter = express.Router();

userRouter.post("/", createUser);
userRouter.post("/login", loginUser);
userRouter.post("/forgot-password", forgotPassword);
userRouter.post("/reset-password/:token",resetPassword)
userRouter.get("/", getAllUsers);
userRouter.put("/:id", updateUser);
userRouter.delete("/:id", deleteUser);

export default userRouter;