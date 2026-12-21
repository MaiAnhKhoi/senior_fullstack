import { randomUUID } from "node:crypto";
import { users, type User } from "./model.ts";

export const getAllUsers = (): User[] => {
  return users;
};

export const getUserById = (id: string): User | undefined => {
  return users.find((user) => user.id === id);
};

export const createUser = (user: User): User => {
  const newUser: User = { ...user, id: randomUUID() };
  users.push(newUser);
  return newUser;
};

export const updateUser = (
  id: string,
  updatedUser: Partial<User>,
): User | undefined => {
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) {
    return undefined;
  }
  users[userIndex] = { ...users[userIndex], ...updatedUser };
  return users[userIndex];
};

export const deleteUser = (id: string): boolean => {
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) {
    return false;
  }
  users.splice(userIndex, 1);
  return true;
};
