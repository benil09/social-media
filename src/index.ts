import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import connectDB from "./config/database.js";
import userRouter from "./routes/user.routes.js";

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/ping', (_req: Request, res: Response) => {
    res.status(200).json({message: "pong"});
});

app.use("/api/users",userRouter)

app.listen(PORT,async () => {
    console.log(`Server started on port ${PORT}`);
    await connectDB();
});