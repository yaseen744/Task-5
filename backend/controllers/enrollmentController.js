const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

// @route POST /api/enrollments/:courseId  (student only)
const enrollInCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const alreadyEnrolled = await Enrollment.findOne({
      student: req.user._id,
      course: course._id,
    });

    if (alreadyEnrolled) {
      return res.status(400).json({ message: "You are already enrolled in this course" });
    }

    const enrollment = await Enrollment.create({
      student: req.user._id,
      course: course._id,
    });

    course.enrolledCount += 1;
    await course.save();

    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({ message: "Could not enroll in course", error: error.message });
  }
};

// @route GET /api/enrollments/my-courses (student only)
const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id }).populate({
      path: "course",
      populate: { path: "instructor", select: "name" },
    });

    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch your enrollments", error: error.message });
  }
};

// @route PUT /api/enrollments/:courseId/lectures/:lectureId (student only)
// Marks a lecture as completed and recalculates progress percentage
const markLectureComplete = async (req, res) => {
  try {
    const { courseId, lectureId } = req.params;

    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId,
    });

    if (!enrollment) {
      return res.status(404).json({ message: "You are not enrolled in this course" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const alreadyMarked = enrollment.completedLectures.some(
      (id) => id.toString() === lectureId
    );

    if (!alreadyMarked) {
      enrollment.completedLectures.push(lectureId);
    }

    const totalLectures = course.lectures.length;
    const completedCount = enrollment.completedLectures.length;
    enrollment.progress = totalLectures > 0 ? Math.round((completedCount / totalLectures) * 100) : 0;
    enrollment.completed = enrollment.progress >= 100;

    await enrollment.save();
    res.json(enrollment);
  } catch (error) {
    res.status(500).json({ message: "Could not update progress", error: error.message });
  }
};

// @route GET /api/enrollments/:courseId/status (student only)
const getEnrollmentStatus = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: req.params.courseId,
    });

    res.json({ enrolled: !!enrollment, enrollment: enrollment || null });
  } catch (error) {
    res.status(500).json({ message: "Could not check enrollment status", error: error.message });
  }
};

module.exports = {
  enrollInCourse,
  getMyEnrollments,
  markLectureComplete,
  getEnrollmentStatus,
};
