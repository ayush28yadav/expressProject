import express from "express";
import {
  getAllStudents,
  searchStudents,
  getStudentById,
  createStudent,
  updateStudent,
  patchStudent,
  deleteStudent,
  getStudentErrorDemo
} from "../controllers/studentController.js";
import { validateStudentBody } from "../middlewares/logger.js";

const router = express.Router();

// Basic route example
router.get("/info", (req, res) => {
  res.json({ message: "This route lives in studentRoutes.js" });
});

// GET all students
router.get("/", getAllStudents);

// GET students by query string using req.query
router.get("/search", searchStudents);

// Demo route with try/catch error handling
router.get("/error-demo", getStudentErrorDemo);

// GET one student by id
router.get("/:id", getStudentById);

// POST create student
router.post("/", validateStudentBody, createStudent);

// PUT update student
router.put("/:id", validateStudentBody, updateStudent);

// PATCH update student partially
router.patch("/:id", patchStudent);

// DELETE student
router.delete("/:id", deleteStudent);

export default router;

