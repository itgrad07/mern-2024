import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${connection.connection.host}`);
  } catch (error) {
    console.log(`Error connection to DB: ${error.message}`);
    process.exit(1); // process code 0 - success, 1 - failure
  }
};
