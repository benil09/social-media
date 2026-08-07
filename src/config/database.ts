import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

async function connectDB(){
    try {
        await mongoose.connect(process.env.MONGODB_URI!);
        console.log(`[Database] MongoDB Connected`);
    } catch (error) {
        console.log(`[Database] MongoDB Connection Error:`, error);
    }
}

export default connectDB;