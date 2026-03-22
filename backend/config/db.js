const mongoose = require('mongoose');

// This function connects our backend to MongoDB.
// I kept it simple so I can understand the flow easily.
const connectDB = async () => {
  try {
    // Step 1: read connection string from .env file
    const mongoUrl = process.env.MONGO_URI;

    // Step 2: connect using mongoose
    await mongoose.connect(mongoUrl);

    // Step 3: if no error, DB connected
    console.log('MongoDB connected successfully');
  } catch (error) {
    // If DB is not connected, backend should not continue
    console.log('MongoDB connection error');
    console.log(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
