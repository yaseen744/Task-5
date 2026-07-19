import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const CATEGORIES = [
  "Web Development",
  "Programming",
  "Data Science",
  "Design",
  "Business",
  "Other",
];

const emptyLecture = () => ({ title: "", videoUrl: "", duration: "" });

const CreateCourse = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [level, setLevel] = useState("Beginner");
  const [thumbnail, setThumbnail] = useState("");
  const [lectures, setLectures] = useState([emptyLecture()]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const updateLecture = (index, field, value) => {
    const updated = [...lectures];
    updated[index][field] = value;
    setLectures(updated);
  };

  const addLecture = () => setLectures([...lectures, emptyLecture()]);
  const removeLecture = (index) => setLectures(lectures.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validLectures = lectures
      .filter((l) => l.title && l.videoUrl)
      .map((l) => ({ ...l, duration: Number(l.duration) || 0 }));

    if (!title || !description) {
      setError("Please fill in the course title and description");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/courses", {
        title,
        description,
        category,
        level,
        thumbnail: thumbnail || undefined,
        lectures: validLectures,
      });
      navigate(`/courses/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not create course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container section page-min-height" style={{ maxWidth: 760 }}>
      <h2>Create a New Course</h2>
      <p style={{ color: "var(--text-secondary)", marginBottom: 30 }}>
        Fill in the details below. You can add as many lectures as you like.
      </p>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="detail-card" style={{ marginBottom: 24 }}>
          <div className="form-group">
            <label>Course Title</label>
            <input
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Complete React Developer Course"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What will students learn in this course?"
              required
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div className="form-group">
              <label>Category</label>
              <select
                className="form-control"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Level</label>
              <select className="form-control" value={level} onChange={(e) => setLevel(e.target.value)}>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Thumbnail URL (optional)</label>
            <input
              className="form-control"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              placeholder="https://example.com/image.jpg"
            />
          </div>
        </div>

        <div className="detail-card">
          <h3 style={{ marginBottom: 16 }}>Lectures</h3>

          {lectures.map((lecture, idx) => (
            <div className="lecture-builder-row" key={idx}>
              <input
                className="form-control"
                placeholder={`Lecture ${idx + 1} title`}
                value={lecture.title}
                onChange={(e) => updateLecture(idx, "title", e.target.value)}
              />
              <input
                className="form-control"
                placeholder="Video embed URL (e.g. YouTube embed link)"
                value={lecture.videoUrl}
                onChange={(e) => updateLecture(idx, "videoUrl", e.target.value)}
              />
              <input
                className="form-control"
                type="number"
                placeholder="Minutes"
                value={lecture.duration}
                onChange={(e) => updateLecture(idx, "duration", e.target.value)}
              />
              {lectures.length > 1 && (
                <button
                  type="button"
                  className="remove-lecture-btn"
                  onClick={() => removeLecture(idx)}
                >
                  ✕
                </button>
              )}
            </div>
          ))}

          <button type="button" className="btn btn-outline" onClick={addLecture} style={{ marginTop: 10 }}>
            + Add Another Lecture
          </button>
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: 24 }} disabled={loading}>
          {loading ? "Publishing..." : "Publish Course"}
        </button>
      </form>
    </div>
  );
};

export default CreateCourse;
