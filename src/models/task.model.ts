import pool from '../config/database';
import { Task, TaskFilters, PaginatedResponse, TaskStatus, TaskPriority } from '../types';
import { v4 as uuidv4 } from 'uuid';

export interface CreateTaskInput {
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate?: string;
  assigneeId?: string;
  createdById: string;
  organizationId: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string | null;
  assigneeId?: string | null;
}

export class TaskModel {
  private mapRow(row: any): Task {
    return {
      id: row.id,
      title: row.title,
      description: row.description,
      priority: row.priority,
      status: row.status,
      dueDate: row.dueDate,
      assigneeId: row.assigneeId,
      createdById: row.createdById,
      organizationId: row.organizationId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }

  async create(input: CreateTaskInput): Promise<Task> {
    const id = uuidv4();
    await pool.execute(
      `INSERT INTO tasks (id, title, description, priority, status, due_date, assignee_id, created_by_id, organization_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, input.title, input.description || null, input.priority, input.status,
       input.dueDate || null, input.assigneeId || null, input.createdById, input.organizationId]
    );
    return this.findById(id) as Promise<Task>;
  }

  async findById(id: string): Promise<Task | null> {
    const [rows] = await pool.execute<any[]>(
      `SELECT id, title, description, priority, status, due_date as dueDate,
       assignee_id as assigneeId, created_by_id as createdById,
       organization_id as organizationId, created_at as createdAt, updated_at as updatedAt
       FROM tasks WHERE id = ?`,
      [id]
    );
    return rows[0] ? this.mapRow(rows[0]) : null;
  }

  async findAll(organizationId: string, filters: TaskFilters): Promise<PaginatedResponse<Task>> {
    const pageRaw = Number(filters.page);
    const limitRaw = Number(filters.limit);
    const page = Number.isInteger(pageRaw) && pageRaw > 0 ? pageRaw : 1;
    const limit = Number.isInteger(limitRaw) && limitRaw > 0 ? Math.min(limitRaw, 100) : 10;
    const offset = (page - 1) * limit;

    const conditions: string[] = ['organization_id = ?'];
    const params: (string | number)[] = [organizationId];

    if (filters.status) { conditions.push('status = ?'); params.push(filters.status); }
    if (filters.priority) { conditions.push('priority = ?'); params.push(filters.priority); }
    if (filters.assignee) { conditions.push('assignee_id = ?'); params.push(filters.assignee); }

    const whereClause = conditions.join(' AND ');

    const [countRows] = await pool.query<any[]>(
      `SELECT COUNT(*) as total FROM tasks WHERE ${whereClause}`,
      params
    );
    const total = countRows[0].total;

    const [rows] = await pool.query<any[]>(
      `SELECT id, title, description, priority, status, due_date as dueDate,
       assignee_id as assigneeId, created_by_id as createdById,
       organization_id as organizationId, created_at as createdAt, updated_at as updatedAt
       FROM tasks WHERE ${whereClause}
       ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    return {
      data: rows.map((row) => this.mapRow(row)),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async update(id: string, input: UpdateTaskInput): Promise<Task | null> {
    const fields: string[] = [];
    const values: unknown[] = [];

    if (input.title !== undefined) { fields.push('title = ?'); values.push(input.title); }
    if (input.description !== undefined) { fields.push('description = ?'); values.push(input.description); }
    if (input.priority !== undefined) { fields.push('priority = ?'); values.push(input.priority); }
    if (input.dueDate !== undefined) { fields.push('due_date = ?'); values.push(input.dueDate); }
    if (input.assigneeId !== undefined) { fields.push('assignee_id = ?'); values.push(input.assigneeId); }

    if (fields.length === 0) return this.findById(id);

    values.push(id);
    await pool.execute(`UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`, values as any[]);
    return this.findById(id);
  }

  async updateStatus(id: string, status: TaskStatus): Promise<Task | null> {
    await pool.execute('UPDATE tasks SET status = ? WHERE id = ?', [status, id]);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await pool.execute('DELETE FROM tasks WHERE id = ?', [id]);
  }
}

export const taskModel = new TaskModel();
