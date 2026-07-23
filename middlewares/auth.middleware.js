import jwt from "jsonwebtoken";

export const authMiddleware = async (req, res, next) =>{
    try{
        const headers = req.headers.authorization;

        if (!headers){
            return res.status(401).json({
                message: "Unauthorized",
                success: false,
            });
        }

        console.log(req.headers.authorization);

        const token = headers.split(" ")[1];

        const decoded = jwt.verify(token, process.env.TOKEN_SECRET_KEY);

        req.user = decoded;

        next();

    }catch(err){
        console.log(err);
        return res.status(500).json({
            message: "Something went wrong.",
            success: false
        });
    }
};