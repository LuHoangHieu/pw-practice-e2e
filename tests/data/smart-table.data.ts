import { type SmartTableUser } from '../pages/smart-table.page';

/**
 * Generates an isolated, worker-safe user payload for Smart Table tests.
 */
export function createUniqueUser(
  suffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`,
): SmartTableUser {
  return {
    id: suffix.slice(-4),
    firstName: `AutoFirst${suffix.slice(-4)}`,
    lastName: `AutoLast${suffix.slice(-4)}`,
    username: `@user_${suffix.slice(-6)}`,
    email: `qa.${suffix.slice(-6)}@example.com`,
    age: '29',
  };
}
