import mongoose from "mongoose";
import env from "./env.js";

export const connectDb = async () => {
  try {
    await mongoose.connect(env.mongo_db_url);
    console.log("mongo db connected");
    console.log(env.mongo_db_url);
    
  } catch (error) {
    console.log(`Failed to connect db ${error}`);
    process.exit(1)
  }
};
