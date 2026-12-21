import express, { type Express, type Request, type Response } from "express";
import { routerUsers } from "./router.ts";

const app: Express = express();

app.use(express.json());
app.use("/api", routerUsers);

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
