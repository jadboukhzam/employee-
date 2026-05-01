import express from "express";
import { getEmployees, createEmployee, updateEmployee, deleteEmployee, searchEmployeeById } from "../controllers/empController.js";

const router = express.Router();


router.get("/", getEmployees);
router.post("/", createEmployee);
router.get("/:id", searchEmployeeById);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);

export default router;