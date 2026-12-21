import express from "express";
import {
  createUserController,
  deleteUserController,
  getAllUsersController,
  getUserByIdController,
  updateUserController,
} from "./controller.ts";
import { StatusCodes } from "http-status-codes";

export const routerUsers = express.Router();

routerUsers.get("/users", (req, res) => {
  res.status(StatusCodes.OK).json({ users: getAllUsersController() });
});

routerUsers.get("/users/:id", (req, res) => {
  const { id } = req.params;
  const user = getUserByIdController(id);
  if (!user) {
    return res.status(StatusCodes.NOT_FOUND).json({ error: "User not found" });
  }
  res.status(StatusCodes.OK).json({ user });
});

routerUsers.post("/users", (req, res) => {
  const { id, email, name } = req.body ?? {};
  if (!email || !name) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ error: "Email and name are required" });
  }
  const user = createUserController({ id, email, name });
  res.status(StatusCodes.CREATED).json({ user });
});

routerUsers.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { email, name } = req.body ?? {};
  if (!email && !name) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ error: "Email or name is required" });
  }
  const user = updateUserController(id, { email, name });
  if (!user) {
    return res.status(StatusCodes.NOT_FOUND).json({ error: "User not found" });
  }
  res.status(StatusCodes.OK).json({ user });
});

routerUsers.delete("/users/:id", (req, res) => {
  const { id } = req.params;
  const deleted = deleteUserController(id);
  if (!deleted) {
    return res.status(StatusCodes.NOT_FOUND).json({ error: "User not found" });
  }

  res.status(StatusCodes.NO_CONTENT).send();
});
