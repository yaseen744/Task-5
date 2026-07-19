import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="container empty-state" style={{ padding: "100px 20px" }}>
      <h1 style={{ fontSize: "3rem" }}>404</h1>
      <h3>Page not found</h3>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
