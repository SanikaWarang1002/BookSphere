import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware";

import { createBook, getAllBooks, getBookById, updateBook, deleteBook } from "../controllers/book.controller";

import upload from "../middlewares/uploads.middleware";

const bookRouter = express.Router();

bookRouter.post("/", authMiddleware,upload.single("coverImage"), createBook);
bookRouter.get("/", authMiddleware, getAllBooks);
bookRouter.get("/:id", authMiddleware, getBookById);
bookRouter.put("/:id", authMiddleware, upload.single("coverImage"), updateBook);
bookRouter.delete("/:id", authMiddleware, deleteBook);

export default bookRouter;