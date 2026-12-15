import { randomUUID } from 'node:crypto';
import { type SmartTableUser } from '../pages/smart-table.page';

/**
 * Generates an isolated, worker-safe user payload for Smart Table tests.
 */
export function createUniqueUser(
  suffix = randomUUID().replace(/-/g, '').slice(0, 8),
): SmartTableUser {
  return {
    id: suffix.slice(0, 6),
    firstName: `AutoFirst${suffix.slice(0, 4)}`,
    lastName: `AutoLast${suffix.slice(0, 4)}`,
    username: `@user_${suffix.slice(0, 6)}`,
    email: `qa.${suffix.slice(0, 6)}@example.com`,
    age: '29',
  };
}
