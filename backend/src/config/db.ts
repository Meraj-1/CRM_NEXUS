import mongoose from 'mongoose';
import { ENV } from './env';

let connectionPromise: Promise<typeof mongoose> | null = null;

mongoose.connection.on('disconnected', () => {
  connectionPromise = null;
});

export const connectDB = async (): Promise<typeof mongoose> => {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  connectionPromise = mongoose.connect(ENV.MONGODB_URI, {
    autoIndex: true,
    serverSelectionTimeoutMS: 5000,
  }).then((conn) => {
    console.log(`[MongoDB] Connected successfully to host: ${conn.connection.host}, database: ${conn.connection.name}`);
    return conn;
  }).catch((error: unknown) => {
    connectionPromise = null;
    console.error('[MongoDB] Connection error:', error);
    throw error;
  });

  return connectionPromise;
};

export const disconnectDB = async (): Promise<void> => {
  await mongoose.disconnect();
  connectionPromise = null;
  console.log('[MongoDB] Disconnected gracefully');
};
