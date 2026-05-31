import pool from '../config/database';
import { Organization } from '../types';
import { v4 as uuidv4 } from 'uuid';

export class OrganizationModel {
  async create(name: string): Promise<Organization> {
    const id = uuidv4();
    await pool.execute(
      'INSERT INTO organizations (id, name) VALUES (?, ?)',
      [id, name]
    );
    return this.findById(id) as Promise<Organization>;
  }

  async findById(id: string): Promise<Organization | null> {
    const [rows] = await pool.execute<any[]>(
      'SELECT id, name, created_at as createdAt, updated_at as updatedAt FROM organizations WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  async findByName(name: string): Promise<Organization | null> {
    const [rows] = await pool.execute<any[]>(
      'SELECT id, name, created_at as createdAt, updated_at as updatedAt FROM organizations WHERE name = ?',
      [name]
    );
    return rows[0] || null;
  }
}

export const organizationModel = new OrganizationModel();
