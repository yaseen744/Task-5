const Course = require("../models/Course");

// @route GET /api/courses
// Public - supports search & category filter via query params
const getCourses = async (req, res) => {
  try {
    const { search, category, level } = req.query;
    const filter = {};

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }
    if (category) {
      filter.category = category;
    }
    if (level) {
      filter.level = level;
    }

    const courses = await Course.find(filter)
      .populate("instructor", "name email")
      .sort({ createdAt: -1 });

    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch courses", error: error.message });
  }
};

// @route GET /api/courses/:id
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate(
      "instructor",
      "name email bio"
    );

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch course", error: error.message });
  }
};

// @route POST /api/courses  (instructor only)
const createCourse = async (req, res) => {
  try {
    const { title, description, category, thumbnail, level, lectures } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({ message: "Title, description and category are required" });
    }

    const course = await Course.create({
      title,
      description,
      category,
      thumbnail,
      level,
      lectures: lectures || [],
      instructor: req.user._id,
    });

    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: "Could not create course", error: error.message });
  }
};

// @route PUT /api/courses/:id  (instructor who owns the course only)
const updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    if (course.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only edit your own courses" });
    }

    const fields = ["title", "description", "category", "thumbnail", "level", "lectures"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        course[field] = req.body[field];
      }
    });

    const updated = await course.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Could not update course", error: error.message });
  }
};

// @route DELETE /api/courses/:id (instructor who owns the course only)
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    if (course.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only delete your own courses" });
    }

    await course.deleteOne();
    res.json({ message: "Course removed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Could not delete course", error: error.message });
  }
};

// @route GET /api/courses/instructor/mine (instructor only)
const getMyCourses = async (req, res) => {
  try {
    const courses = await Course.find({ instructor: req.user._id }).sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch your courses", error: error.message });
  }
};

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getMyCourses,
};
