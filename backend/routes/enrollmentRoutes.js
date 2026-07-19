const express = require("express");
const {
  enrollInCourse,
  getMyEnrollments,
  markLectureComplete,
  getEnrollmentStatus,
} = require("../controllers/enrollmentController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/:courseId", protect, authorize("student"), enrollInCourse);
router.get("/my-courses", protect, authorize("student"), getMyEnrollments);
router.get("/:courseId/status", protect, authorize("student"), getEnrollmentStatus);
router.put(
  "/:courseId/lectures/:lectureId",
  protect,
  authorize("student"),
  markLectureComplete
);

module.exports = router;
