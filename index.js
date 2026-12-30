import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

//routers
import userRouter from "./routers/user.router";
import authorRouter from "./routers/author.router";
import bookRouter from "./routers/book.router";

const PORT = process.env.PORT || 8000;

const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Backend is working");
});
app.use("/uploads", express.static("uploads"));

//routes
app.use("/api/v1/users", userRouter);
app.use("/api/v1/authors", authorRouter);
app.use("/api/v1/books", bookRouter)

// app.listen(PORT, ()=>{console.log(`Server is running on PORT: ${PORT}`)})

mongoose.connect(process.env.MONGODB_URI)
.then(()=>{console.log("Connected to MongoDB Atlas");
  app.listen(PORT, ()=>{console.log(`Server is running on PORT: ${PORT}`)})
})
.catch(err=> {console.error("Something went wrong while connecting to MongoDB")})


