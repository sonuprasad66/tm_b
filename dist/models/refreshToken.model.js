"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.refreshTokenModel = exports.RefreshTokenModel = void 0;
const database_1 = __importDefault(require("../config/database"));
const uuid_1 = require("uuid");
class RefreshTokenModel {
    async create(token, userId, expiresAt) {
        const id = (0, uuid_1.v4)();
        await database_1.default.execute('INSERT INTO refresh_tokens (id, token, user_id, expires_at) VALUES (?, ?, ?, ?)', [id, token, userId, expiresAt]);
        return this.findByToken(token);
    }
    async findByToken(token) {
        const [rows] = await database_1.default.execute(`SELECT id, token, user_id as userId, expires_at as expiresAt, created_at as createdAt
       FROM refresh_tokens WHERE token = ?`, [token]);
        return rows[0] || null;
    }
    async deleteByToken(token) {
        await database_1.default.execute('DELETE FROM refresh_tokens WHERE token = ?', [token]);
    }
    async deleteByUserId(userId) {
        await database_1.default.execute('DELETE FROM refresh_tokens WHERE user_id = ?', [userId]);
    }
    async deleteExpired() {
        await database_1.default.execute('DELETE FROM refresh_tokens WHERE expires_at < NOW()');
    }
}
exports.RefreshTokenModel = RefreshTokenModel;
exports.refreshTokenModel = new RefreshTokenModel();
//# sourceMappingURL=refreshToken.model.js.map