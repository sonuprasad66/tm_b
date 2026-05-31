import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { logger } from './logger';


const sslCaPath = process.env.DB_SSL_CA;
const sslConfig = sslCaPath
  ? { ssl: { ca: fs.readFileSync(path.resolve(sslCaPath)) } }
  : {};

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'taskuser',
  password: process.env.DB_PASSWORD || 'taskpassword',
  database: process.env.DB_NAME || 'tasktracker',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: '+00:00',
  ...sslConfig,
});

export const testConnection = async (): Promise<void> => {
  try {
    const connection = await pool.getConnection();
    logger.info('MySQL connected successfully');
    connection.release();
  } catch (error) {
    logger.error('MySQL connection failed:', error);
    throw error;
  }
};

export default pool;
