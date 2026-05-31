"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllowedTransitions = exports.validateTransition = exports.isValidTransition = void 0;
const task_constants_1 = require("../constants/task.constants");
const errors_1 = require("./errors");
const isValidTransition = (from, to) => {
    const allowed = task_constants_1.TASK_STATUS_TRANSITIONS[from];
    return allowed.includes(to);
};
exports.isValidTransition = isValidTransition;
const validateTransition = (from, to) => {
    if (!(0, exports.isValidTransition)(from, to)) {
        throw new errors_1.InvalidTransitionError(from, to);
    }
};
exports.validateTransition = validateTransition;
const getAllowedTransitions = (from) => {
    return task_constants_1.TASK_STATUS_TRANSITIONS[from] || [];
};
exports.getAllowedTransitions = getAllowedTransitions;
//# sourceMappingURL=task.transitions.js.map