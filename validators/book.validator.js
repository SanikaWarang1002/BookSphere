import { body } from "express-validator";

export const bookValidation = [
    body("title").notEmpty().withMessage("Book title is required"),
    body("author").isMongoId().withMessage("Invalid author ID")
];