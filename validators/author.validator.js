import { body } from "express-validator";

export const authorvalidation = [
    body("name").notEmpty().withMessage("Author name is required"),
    body("birthname").optional().isISO8601()
];