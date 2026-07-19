import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const InstructorDashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/courses/instructor/mine");
      setCourses(data);
    } catch (err) {
      console.error("Could not load your courses", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleDelete = async (courseId) => {
    if (!window.confirm("Delete this course? This cannot be undone.")) return;
    try {
      await api.delete(`/courses/${courseId}`);
      fetchCourses();
    } catch (err) {
      console.error("Could not delete course", err);
    }
  };

  const totalStudents = courses.reduce((sum, c) => sum + (c.enrolledCount || 0), 0);
  const totalLectures = courses.reduce((sum, c) => sum + (c.lectures?.length || 0), 0);

  return (
    <div className="container section page-min-height">
      <div className="dashboard-header">
        <div>
          <h2>Welcome back, {user.name.split(" ")[0]}</h2>
          <p style={{ color: "var(--text-secondary)" }}>Manage the courses you teach.</p>
        </div>
        <Link to="/instructor/create-course" className="btn btn-primary">
          + New Course
        </Link>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <div className="stat-card-value">{courses.length}</div>
          <div className="stat-card-label">Published Courses</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-value">{totalStudents}</div>
          <div className="stat-card-label">Total Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-value">{totalLectures}</div>
          <div className="stat-card-label">Total Lectures</div>
        </div>
      </div>

      <h3 style={{ marginBottom: 16 }}>Your Courses</h3>

      {loading && <p className="loading-text">Loading your courses...</p>}

      {!loading && courses.length === 0 && (
        <div className="empty-state">
          <h3>You haven't published any course yet</h3>
          <p>Create your first course to start teaching students.</p>
        </div>
      )}

      {!loading && courses.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Course</th>
                <th>Category</th>
                <th>Lectures</th>
                <th>Students</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course._id}>
                  <td style={{ fontWeight: 600 }}>{course.title}</td>
                  <td>{course.category}</td>
                  <td>{course.lectures.length}</td>
                  <td>{course.enrolledCount}</td>
                  <td>
                    <button className="icon-btn" onClick={() => handleDelete(course._id)}>
                      Delete
                    </button>
                    <Link to={`/courses/${course._id}`} className="icon-btn">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default InstructorDashboard;
