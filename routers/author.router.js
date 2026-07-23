import express from "express";

import { createAuthor, getAllAuthors, getauthorById, updateAuthor, deleteAuthor } from "../controllers/author.controller";

const authorRouter = express.Router();

authorRouter.post("/", createAuthor);
authorRouter.get("/", getAllAuthors);
authorRouter.get("/:id", getauthorById);
authorRouter.put("/:id", updateAuthor);
authorRouter.delete("/:id", deleteAuthor);

export default authorRouter;