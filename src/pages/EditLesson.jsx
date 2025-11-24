import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

function EditLesson() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState({ title: "", content: "", courseId: "" });
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get(`/lessons/${id}`),
      api.get("/courses")
    ])
      .then(([lessonRes, coursesRes]) => {
        setLesson(lessonRes.data);
        setCourses(coursesRes.data);
      })
      .catch(() => alert("Failed to load data"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    api.put(`/lessons/${id}`, lesson)
      .then(() => navigate(`/lessons/${id}`))
      .catch(() => alert("Failed to update lesson"));
  };

  if (loading) return <p className="text-center mt-8">Loading...</p>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Edit Lesson</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block font-semibold mb-1">Title</label>
          <input
            type="text"
            value={lesson.title}
            onChange={(e) => setLesson({ ...lesson, title: e.target.value })}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Content</label>
          <textarea
            value={lesson.content}
            onChange={(e) => setLesson({ ...lesson, content: e.target.value })}
            className="w-full border p-2 rounded"
            rows="6"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Course</label>
          <select
            value={lesson.courseId}
            onChange={(e) => setLesson({ ...lesson, courseId: Number(e.target.value) })}
            className="w-full border p-2 rounded"
            required
          >
            <option value="">Select a course</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default EditLesson;