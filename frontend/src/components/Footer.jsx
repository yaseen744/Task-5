const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          <strong>Learnify</strong> — a MERN stack e-learning platform built for hands-on learning.
        </p>
        <p style={{ marginTop: 6 }}>&copy; {new Date().getFullYear()} Learnify. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
