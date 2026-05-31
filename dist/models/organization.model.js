"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.organizationModel = exports.OrganizationModel = void 0;
const database_1 = __importDefault(require("../config/database"));
const uuid_1 = require("uuid");
class OrganizationModel {
    async create(name) {
        const id = (0, uuid_1.v4)();
        await database_1.default.execute('INSERT INTO organizations (id, name) VALUES (?, ?)', [id, name]);
        return this.findById(id);
    }
    async findById(id) {
        const [rows] = await database_1.default.execute('SELECT id, name, created_at as createdAt, updated_at as updatedAt FROM organizations WHERE id = ?', [id]);
        return rows[0] || null;
    }
    async findByName(name) {
        const [rows] = await database_1.default.execute('SELECT id, name, created_at as createdAt, updated_at as updatedAt FROM organizations WHERE name = ?', [name]);
        return rows[0] || null;
    }
}
exports.OrganizationModel = OrganizationModel;
exports.organizationModel = new OrganizationModel();
//# sourceMappingURL=organization.model.js.map