import "dotenv/config";
import express from "express";
import { TodayRouter } from "./today/today.routes.js";

const devUserId = process.env.DEV_USER_ID;

if (!devUserId) {
  throw new Error("DEV_USER_ID is not set. Check apps/api/.env");
}

const app = express();
app.use(express.json());

app.use("/today", TodayRouter);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});