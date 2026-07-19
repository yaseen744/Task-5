import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark"></span>
          Learnify
        </Link>

        <div className="nav-links">
          <Link to="/courses">Browse Courses</Link>

          {!user && (
            <>
              <Link to="/login">Log In</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: "8px 18px" }}>
                Get Started
              </Link>
            </>
          )}

          {user && user.role === "student" && (
            <Link to="/dashboard">My Learning</Link>
          )}

          {user && user.role === "instructor" && (
            <>
              <Link to="/instructor/dashboard">Instructor Panel</Link>
              <Link to="/instructor/create-course">+ New Course</Link>
            </>
          )}

          {user && (
            <span className="nav-user-pill">
              {user.name}
              <span className="role-badge">{user.role}</span>
            </span>
          )}

          {user && (
            <a onClick={handleLogout} style={{ cursor: "pointer" }}>
              Log Out
            </a>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
