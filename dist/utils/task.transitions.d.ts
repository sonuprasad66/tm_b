import { TaskStatus } from '../types';
export declare const isValidTransition: (from: TaskStatus, to: TaskStatus) => boolean;
export declare const validateTransition: (from: TaskStatus, to: TaskStatus) => void;
export declare const getAllowedTransitions: (from: TaskStatus) => TaskStatus[];
//# sourceMappingURL=task.transitions.d.ts.map