import { users, type User } from "./model.ts";

export function getUsers(): User[] {
  return users;
}

export function getUserById(id: number): User | undefined {
  return users.find((user) => user.id === id);
}

export function createUser(user: User): User {
  const newUser: User = {
    ...user,
    id: users.length + 1,
  };
  users.push(newUser);
  return newUser;
}

export function updateUser(
  id: number,
  updatedUser: Partial<User>,
): User | undefined {
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex !== -1) {
    users[userIndex] = { ...users[userIndex], ...updatedUser };
    return users[userIndex];
  }
  return undefined;
}

export function deleteUser(id: number): boolean {
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex !== -1) {
    users.splice(userIndex, 1);
    return true;
  }
  return false;
}
