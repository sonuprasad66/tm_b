"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userModel = exports.UserModel = void 0;
const database_1 = __importDefault(require("../config/database"));
const uuid_1 = require("uuid");
class UserModel {
    async create(input) {
        const id = (0, uuid_1.v4)();
        await database_1.default.execute(`INSERT INTO users (id, first_name, last_name, email, password, role, organization_id)
       VALUES (?, ?, ?, ?, ?, ?, ?)`, [id, input.firstName, input.lastName, input.email, input.password, input.role, input.organizationId]);
        return this.findById(id);
    }
    async findById(id) {
        const [rows] = await database_1.default.execute(`SELECT id, first_name as firstName, last_name as lastName, email, password, role,
       organization_id as organizationId, created_at as createdAt, updated_at as updatedAt
       FROM users WHERE id = ?`, [id]);
        return rows[0] || null;
    }
    async findByEmail(email) {
        const [rows] = await database_1.default.execute(`SELECT id, first_name as firstName, last_name as lastName, email, password, role,
       organization_id as organizationId, created_at as createdAt, updated_at as updatedAt
       FROM users WHERE email = ?`, [email]);
        return rows[0] || null;
    }
    async findByOrganization(organizationId) {
        const [rows] = await database_1.default.execute(`SELECT id, first_name as firstName, last_name as lastName, email, role,
       organization_id as organizationId, created_at as createdAt, updated_at as updatedAt
       FROM users WHERE organization_id = ?`, [organizationId]);
        return rows;
    }
    async update(id, updates) {
        const fields = [];
        const values = [];
        if (updates.firstName) {
            fields.push('first_name = ?');
            values.push(updates.firstName);
        }
        if (updates.lastName) {
            fields.push('last_name = ?');
            values.push(updates.lastName);
        }
        if (updates.role) {
            fields.push('role = ?');
            values.push(updates.role);
        }
        if (fields.length === 0)
            return this.findById(id);
        values.push(id);
        await database_1.default.execute(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values);
        return this.findById(id);
    }
    async delete(id) {
        await database_1.default.execute('DELETE FROM users WHERE id = ?', [id]);
    }
}
exports.UserModel = UserModel;
exports.userModel = new UserModel();
//# sourceMappingURL=user.model.js.map