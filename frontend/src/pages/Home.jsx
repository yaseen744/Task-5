import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import CourseCard from "../components/CourseCard";

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get("/courses");
        setFeatured(data.slice(0, 3));
      } catch (err) {
        console.error("Could not load featured courses", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <span className="hero-eyebrow">Learn at your own pace</span>
            <h1>Build real skills with courses taught by working instructors.</h1>
            <p>
              Learnify connects students with instructors across web development, design,
              data science and more — with lecture-by-lecture progress tracking so you always
              know where you left off.
            </p>
            <div className="hero-actions">
              <Link to="/courses" className="btn btn-primary">
                Browse Courses
              </Link>
              <Link to="/register" className="btn btn-outline" style={{ borderColor: "#fff", color: "#fff" }}>
                Become an Instructor
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">{featured.length > 0 ? "50+" : "—"}</div>
                <div className="hero-stat-label">Active Courses</div>
              </div>
              <div>
                <div className="hero-stat-num">1.2k+</div>
                <div className="hero-stat-label">Students Learning</div>
              </div>
              <div>
                <div className="hero-stat-num">4.7/5</div>
                <div className="hero-stat-label">Average Rating</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-row">
              <div className="hero-visual-icon">📹</div>
              <div>
                <div style={{ fontWeight: 600 }}>Video Lectures</div>
                <div style={{ fontSize: "0.82rem", color: "#94a1b8" }}>Watch anytime, anywhere</div>
              </div>
            </div>
            <div className="hero-visual-row">
              <div className="hero-visual-icon">📊</div>
              <div>
                <div style={{ fontWeight: 600 }}>Progress Tracking</div>
                <div style={{ fontSize: "0.82rem", color: "#94a1b8" }}>Pick up right where you stopped</div>
              </div>
            </div>
            <div className="hero-visual-row">
              <div className="hero-visual-icon">🎓</div>
              <div>
                <div style={{ fontWeight: 600 }}>Real Instructors</div>
                <div style={{ fontSize: "0.82rem", color: "#94a1b8" }}>Learn from people who build things</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Featured Courses</h2>
              <p>A few courses students are enrolling in right now.</p>
            </div>
            <Link to="/courses" className="btn btn-outline">
              View All
            </Link>
          </div>

          {loading && <p className="loading-text">Loading courses...</p>}

          {!loading && featured.length === 0 && (
            <div className="empty-state">
              <h3>No courses published yet</h3>
              <p>Check back soon, or register as an instructor to publish the first one.</p>
            </div>
          )}

          {!loading && featured.length > 0 && (
            <div className="course-grid">
              {featured.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
