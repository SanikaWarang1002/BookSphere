import express from "express";
import { register,login } from "../controllers/auth.controller";
import { registerValidation, loginValidation } from "../validators/auth.validator";
import { validate } from "../middlewares/validate";

const router = express.Router();

router.post("/register", registerValidation, validate, register);
router.post("/login", loginValidation, validate, login);

export default router;



// import authMiddleware from "../middleware/auth.middleware.js";

// router.post("/authors", authMiddleware, createAuthor);
// router.post("/books", authMiddleware, upload.single("cover"), createBook);
