import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "./service.ts";
import { type User } from "./model.ts";
import { type Request, type Response } from "express";

export function getAllUsers(req: Request, res: Response): void {
  const users = getUsers();
  res.json(users);
}
