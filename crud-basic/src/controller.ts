import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "./service.ts";
import { type User } from "./model.ts";

export const getAllUsersController = (): User[] => {
  return getAllUsers();
};

export const getUserByIdController = (id: string): User | undefined => {
  return getUserById(id);
};

export const createUserController = (user: User): User => {
  return createUser(user);
};

export const updateUserController = (
  id: string,
  updatedUser: Partial<User>,
): User | undefined => {
  return updateUser(id, updatedUser);
};

export const deleteUserController = (id: string): boolean => {
  return deleteUser(id);
};
