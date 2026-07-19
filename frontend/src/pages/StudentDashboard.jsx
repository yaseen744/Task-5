import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import ProgressBar from "../components/ProgressBar";

const StudentDashboard = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        const { data } = await api.get("/enrollments/my-courses");
        setEnrollments(data);
      } catch (err) {
        console.error("Could not load your enrollments", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEnrollments();
  }, []);

  const completedCount = enrollments.filter((e) => e.completed).length;
  const inProgressCount = enrollments.length - completedCount;
  const avgProgress =
    enrollments.length > 0
      ? Math.round(enrollments.reduce((sum, e) => sum + e.progress, 0) / enrollments.length)
      : 0;

  return (
    <div className="container section page-min-height">
      <div className="dashboard-header">
        <div>
          <h2>Welcome back, {user.name.split(" ")[0]}</h2>
          <p style={{ color: "var(--text-secondary)" }}>Here's where you left off.</p>
        </div>
        <Link to="/courses" className="btn btn-primary">
          Browse More Courses
        </Link>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <div className="stat-card-value">{enrollments.length}</div>
          <div className="stat-card-label">Enrolled Courses</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-value">{inProgressCount}</div>
          <div className="stat-card-label">In Progress</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-value">{completedCount}</div>
          <div className="stat-card-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-value">{avgProgress}%</div>
          <div className="stat-card-label">Average Progress</div>
        </div>
      </div>

      <h3 style={{ marginBottom: 16 }}>My Courses</h3>

      {loading && <p className="loading-text">Loading your courses...</p>}

      {!loading && enrollments.length === 0 && (
        <div className="empty-state">
          <h3>You haven't enrolled in any course yet</h3>
          <p>Browse the catalog and start learning today.</p>
        </div>
      )}

      {!loading &&
        enrollments.map((enr) => (
          <div className="dashboard-course-row" key={enr._id}>
            <img src={enr.course.thumbnail} alt={enr.course.title} />
            <div className="dashboard-course-info">
              <h4>{enr.course.title}</h4>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: 8 }}>
                By {enr.course.instructor?.name}
              </p>
              <ProgressBar percent={enr.progress} />
            </div>
            <Link to={`/courses/${enr.course._id}`} className="btn btn-outline">
              {enr.completed ? "Review" : "Continue"}
            </Link>
          </div>
        ))}
    </div>
  );
};

export default StudentDashboard;
