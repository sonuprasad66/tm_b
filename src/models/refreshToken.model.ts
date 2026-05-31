import pool from '../config/database';
import { RefreshToken } from '../types';
import { v4 as uuidv4 } from 'uuid';

export class RefreshTokenModel {
  async create(token: string, userId: string, expiresAt: Date): Promise<RefreshToken> {
    const id = uuidv4();
    await pool.execute(
      'INSERT INTO refresh_tokens (id, token, user_id, expires_at) VALUES (?, ?, ?, ?)',
      [id, token, userId, expiresAt]
    );
    return this.findByToken(token) as Promise<RefreshToken>;
  }

  async findByToken(token: string): Promise<RefreshToken | null> {
    const [rows] = await pool.execute<any[]>(
      `SELECT id, token, user_id as userId, expires_at as expiresAt, created_at as createdAt
       FROM refresh_tokens WHERE token = ?`,
      [token]
    );
    return rows[0] || null;
  }

  async deleteByToken(token: string): Promise<void> {
    await pool.execute('DELETE FROM refresh_tokens WHERE token = ?', [token]);
  }

  async deleteByUserId(userId: string): Promise<void> {
    await pool.execute('DELETE FROM refresh_tokens WHERE user_id = ?', [userId]);
  }

  async deleteExpired(): Promise<void> {
    await pool.execute('DELETE FROM refresh_tokens WHERE expires_at < NOW()');
  }
}

export const refreshTokenModel = new RefreshTokenModel();
