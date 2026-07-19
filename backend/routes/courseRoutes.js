const express = require("express");
const {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getMyCourses,
} = require("../controllers/courseController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getCourses);
router.get("/instructor/mine", protect, authorize("instructor"), getMyCourses);
router.get("/:id", getCourseById);
router.post("/", protect, authorize("instructor"), createCourse);
router.put("/:id", protect, authorize("instructor"), updateCourse);
router.delete("/:id", protect, authorize("instructor"), deleteCourse);

module.exports = router;
