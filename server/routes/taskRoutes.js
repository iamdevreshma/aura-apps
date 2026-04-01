import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";
import authMiddleware from "../middleware/authMiddleware.js";


const router = express.Router();

// protect all routes
router.use(authMiddleware);                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        

router.post("/", createTask);       // CREATE
router.get("/", getTasks);          // READ
router.put("/:id", updateTask);     // UPDATE
router.delete("/:id", deleteTask);  // DELETE

export default router;