import { TaskStatus } from '../types';
import { TASK_STATUS_TRANSITIONS } from '../constants/task.constants';
import { InvalidTransitionError } from './errors';

export const isValidTransition = (from: TaskStatus, to: TaskStatus): boolean => {
  const allowed = TASK_STATUS_TRANSITIONS[from];
  return allowed.includes(to);
};

export const validateTransition = (from: TaskStatus, to: TaskStatus): void => {
  if (!isValidTransition(from, to)) {
    throw new InvalidTransitionError(from, to);
  }
};

export const getAllowedTransitions = (from: TaskStatus): TaskStatus[] => {
  return TASK_STATUS_TRANSITIONS[from] || [];
};
