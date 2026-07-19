import { Link } from "react-router-dom";

const CourseCard = ({ course }) => {
  return (
    <Link to={`/courses/${course._id}`} className="course-card">
      <img src={course.thumbnail} alt={course.title} className="course-thumb" />
      <div className="course-body">
        <span className="course-category">{course.category}</span>
        <h3 className="course-title">{course.title}</h3>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }}>
          By {course.instructor?.name || "Unknown Instructor"}
        </p>
        <div className="course-meta">
          <span className="course-level">{course.level}</span>
          <span>{course.lectures?.length || 0} lectures</span>
          <span>{course.enrolledCount || 0} enrolled</span>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
