import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const databaseUrl =
      "Your MongoDB connection string";

    await mongoose.connect(databaseUrl, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });
    console.log("Jay Connected");
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};
