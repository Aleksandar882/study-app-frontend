import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api.js";
import { useAuth } from "../context/AuthContext";

function Lessons() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [userProgress, setUserProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAuth();

  const user = JSON.parse(localStorage.getItem("user")) || null;

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await api.get(`/courses/${courseId}`);
        setLessons(res.data.lessons || []);

        if (user?.token) {
          const progressRes = await api.get("/userprogress/me", {
            headers: { Authorization: `Bearer ${user.token}` },
          });
          setUserProgress(progressRes.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [courseId, user?.token]);

  const handleDeleteLesson = async (lessonId) => {
    if (!confirm("Delete this lesson?")) return;

    try {
      await api.delete(`/lessons/${lessonId}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setLessons((prev) => prev.filter((l) => l.id !== lessonId));
    } catch (err) {
      console.error("Failed to delete lesson", err);
    }
  };

  const isCompleted = (lessonId) =>
    userProgress.some((p) => p.lessonId === lessonId && p.completed);

  if (loading) return <p className="text-center mt-8">Loading lessons...</p>;

  return (
    <div className="p-6 bg-blue-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Lessons</h1>
      <div className="flex flex-col gap-4">
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className={`cursor-pointer rounded-lg p-4 border shadow transition
              ${isCompleted(lesson.id) ? "bg-green-200 hover:bg-green-300" : "bg-white hover:shadow-lg"}`}
            onClick={() => navigate(`/lessons/${lesson.id}`)}
          >
            <h2 className="text-xl font-semibold">{lesson.order}. {lesson.title}</h2>
            {isCompleted(lesson.id) && (
              <span className="text-green-800 font-bold">✓ Completed</span>
            )}

            {isAdmin && (
              <div className="flex justify-center gap-2 mt-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/lessons/${lesson.id}/edit`);
                  }}
                  className="px-3 py-1.5 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
                >
                  Edit
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteLesson(lesson.id);
                  }}
                  className="px-3 py-1.5 text-sm bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {isAdmin && (
        <button
          onClick={() => navigate("/add-lesson", { state: { courseId } })}
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded mt-6 hover:bg-blue-700 transition"
        >
          Add Lesson
        </button>
      )}
    </div>
  );
}

export default Lessons;