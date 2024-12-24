import mongoose from "mongoose";

const connect = async () => {
  try {
    console.log("Trying to connect to your database");
    await mongoose.connect(process.env.MONGODB_URI, {});
    console.log("Database Connected!!!");
  } catch (error) {
    console.log("Failed to connect to mongoDB", error.message);
    process.exit(1);
  }
};

export default connect