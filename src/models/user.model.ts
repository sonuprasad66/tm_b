import pool from '../config/database';
import { User, UserRole } from '../types';
import { v4 as uuidv4 } from 'uuid';

export interface CreateUserInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: UserRole;
  organizationId: string;
}

export class UserModel {
  async create(input: CreateUserInput): Promise<User> {
    const id = uuidv4();
    await pool.execute(
      `INSERT INTO users (id, first_name, last_name, email, password, role, organization_id)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, input.firstName, input.lastName, input.email, input.password, input.role, input.organizationId]
    );
    return this.findById(id) as Promise<User>;
  }

  async findById(id: string): Promise<User | null> {
    const [rows] = await pool.execute<any[]>(
      `SELECT id, first_name as firstName, last_name as lastName, email, password, role,
       organization_id as organizationId, created_at as createdAt, updated_at as updatedAt
       FROM users WHERE id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const [rows] = await pool.execute<any[]>(
      `SELECT id, first_name as firstName, last_name as lastName, email, password, role,
       organization_id as organizationId, created_at as createdAt, updated_at as updatedAt
       FROM users WHERE email = ?`,
      [email]
    );
    return rows[0] || null;
  }

  async findByOrganization(organizationId: string): Promise<Omit<User, 'password'>[]> {
    const [rows] = await pool.execute<any[]>(
      `SELECT id, first_name as firstName, last_name as lastName, email, role,
       organization_id as organizationId, created_at as createdAt, updated_at as updatedAt
       FROM users WHERE organization_id = ?`,
      [organizationId]
    );
    return rows;
  }

  async update(id: string, updates: Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>): Promise<User | null> {
    const fields: string[] = [];
    const values: unknown[] = [];

    if (updates.firstName) { fields.push('first_name = ?'); values.push(updates.firstName); }
    if (updates.lastName) { fields.push('last_name = ?'); values.push(updates.lastName); }
    if (updates.role) { fields.push('role = ?'); values.push(updates.role); }

    if (fields.length === 0) return this.findById(id);

    values.push(id);
    await pool.execute(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values as any[]);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await pool.execute('DELETE FROM users WHERE id = ?', [id]);
  }
}

export const userModel = new UserModel();
