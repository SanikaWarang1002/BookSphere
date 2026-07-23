import { body } from "express-validator";

export const registerValidation = [
    body("email")
    .isEmail()
    .withMessage("Inavild email format"),

    body("password")
    .isLength({ min: 6})
    .withMessage("Password must be atleast 6 characters")    
];

export const loginValidation = [
    body("email").isEmail(),
    body("password").notEmpty()
];