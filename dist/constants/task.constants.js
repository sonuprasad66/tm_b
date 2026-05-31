"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CACHE_KEY_PREFIX = exports.CACHE_TTL = exports.TASK_STATUSES = exports.TASK_PRIORITIES = exports.TASK_STATUS_TRANSITIONS = void 0;
exports.TASK_STATUS_TRANSITIONS = {
    TODO: ['IN_PROGRESS', 'BLOCKED'],
    IN_PROGRESS: ['IN_REVIEW', 'BLOCKED'],
    IN_REVIEW: ['DONE', 'BLOCKED'],
    DONE: [],
    BLOCKED: ['TODO', 'IN_PROGRESS'],
};
exports.TASK_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
exports.TASK_STATUSES = ['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE', 'BLOCKED'];
exports.CACHE_TTL = 300;
exports.CACHE_KEY_PREFIX = 'tasks:user:';
//# sourceMappingURL=task.constants.js.map