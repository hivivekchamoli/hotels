import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Define the MongoDB connection URL
// const mongoURL = process.env.MONOGODB_URL_LOCAL  // replace hotels with your database name
const mongoURL = process.env.MONGODB_URL

mongoose.connect(mongoURL);


// Get the default Connection
// Mongoose maintains a default connection object representing the MongoDB connection
const db = mongoose.connection;


// Define event listners for database connection
db.on('connected', () => {
  console.log('✅ Connected to MongoDB Server');
});

db.on('disconnected', () => {
  console.log('⚠️ Disconnected from MongoDB Server');
});

db.on('error', (err) => {
  console.error('❌ MongoDB Connection Error:', err);
});

// Export the database connection 
export default db;
