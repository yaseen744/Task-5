import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import ProgressBar from "../components/ProgressBar";

const CourseDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [activeLecture, setActiveLecture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const { data: courseData } = await api.get(`/courses/${id}`);
      setCourse(courseData);
      setActiveLecture(courseData.lectures?.[0] || null);

      if (user && user.role === "student") {
        const { data: statusData } = await api.get(`/enrollments/${id}/status`);
        setEnrollment(statusData.enrollment);
      }
    } catch (err) {
      setError("Could not load this course.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, user]);

  const handleEnroll = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    setEnrolling(true);
    try {
      await api.post(`/enrollments/${id}`);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Could not enroll in this course");
    } finally {
      setEnrolling(false);
    }
  };

  const handleMarkComplete = async (lectureId) => {
    try {
      const { data } = await api.put(`/enrollments/${id}/lectures/${lectureId}`);
      setEnrollment(data);
    } catch (err) {
      console.error("Could not update progress", err);
    }
  };

  if (loading) return <p className="loading-text">Loading course...</p>;
  if (error) return <div className="container section"><div className="alert alert-error">{error}</div></div>;
  if (!course) return null;

  const isEnrolled = !!enrollment;
  const isCompleted = (lectureId) =>
    enrollment?.completedLectures?.some((cid) => cid === lectureId);

  return (
    <div>
      <div className="course-detail-header">
        <div className="container">
          <span className="course-category">{course.category}</span>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <div className="instructor-line">
            Taught by <strong>{course.instructor?.name}</strong> · {course.level} level ·{" "}
            {course.lectures.length} lectures
          </div>
        </div>
      </div>

      <div className="container course-detail-grid">
        <div className="detail-card">
          {isEnrolled && activeLecture && (
            <div style={{ marginBottom: 24 }}>
              <iframe
                className="video-player"
                src={activeLecture.videoUrl}
                title={activeLecture.title}
                allowFullScreen
              ></iframe>
              <h3 style={{ marginTop: 16 }}>{activeLecture.title}</h3>
            </div>
          )}

          <h3>Course Content</h3>
          <ul className="lecture-list">
            {course.lectures.map((lecture, idx) => (
              <li
                key={lecture._id}
                className={`lecture-item ${isCompleted(lecture._id) ? "completed" : ""}`}
              >
                <span className="lecture-index">
                  {isCompleted(lecture._id) ? "✓" : idx + 1}
                </span>
                <span
                  className="lecture-title"
                  style={{ cursor: isEnrolled ? "pointer" : "default" }}
                  onClick={() => isEnrolled && setActiveLecture(lecture)}
                >
                  {lecture.title}
                </span>
                <span className="lecture-duration">{lecture.duration} min</span>
                {isEnrolled && !isCompleted(lecture._id) && (
                  <button
                    className="icon-btn"
                    onClick={() => handleMarkComplete(lecture._id)}
                  >
                    Mark Done
                  </button>
                )}
              </li>
            ))}
            {course.lectures.length === 0 && (
              <p style={{ color: "var(--text-secondary)" }}>
                No lectures have been added to this course yet.
              </p>
            )}
          </ul>
        </div>

        <div className="detail-card enroll-card">
          <div className="enroll-price">Free Access</div>

          {!user && (
            <button className="btn btn-primary btn-block" onClick={handleEnroll}>
              Log In to Enroll
            </button>
          )}

          {user && user.role === "instructor" && (
            <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }}>
              Instructors cannot enroll in courses.
            </p>
          )}

          {user && user.role === "student" && !isEnrolled && (
            <button className="btn btn-primary btn-block" onClick={handleEnroll} disabled={enrolling}>
              {enrolling ? "Enrolling..." : "Enroll Now"}
            </button>
          )}

          {user && user.role === "student" && isEnrolled && (
            <>
              <p style={{ fontSize: "0.88rem", color: "var(--emerald-700)", fontWeight: 600, marginBottom: 14 }}>
                ✓ You're enrolled
              </p>
              <ProgressBar percent={enrollment.progress} />
            </>
          )}

          <div style={{ marginTop: 20, fontSize: "0.85rem", color: "var(--text-secondary)" }}>
            <p>✓ {course.lectures.length} on-demand video lectures</p>
            <p>✓ Progress tracking</p>
            <p>✓ Learn at your own pace</p>
          </div>
        </div>
      </div>

      <div style={{ height: 60 }}></div>
    </div>
  );
};

export default CourseDetail;
