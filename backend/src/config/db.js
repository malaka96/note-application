import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    mongoose.connect(process.env.MONGO_URI);
    console.log("monogoDB connected successfully");
  } catch (e) {
    console.log("Error connection mongoDB");
    process.exit(1);
  }
};
