import express from "express";
import { protectRoute, isAdminRoute } from "../middleware/authMiddleware.js";

const taskRoutes = express.Router();

route.post("/create", protectRoute, isAdminRoute, createTask);
route.post("/duplicate/:id", protectRoute, isAdminRoute, duplicateTask);
route.post("/activity/:id", protectRoute, postTaskActivity);

route.get("/dashboard", protectRoute, getDashboardStats);
export default taskRoutes;