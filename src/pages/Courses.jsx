import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../api/api.js";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAdmin, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/courses")
      .then((res) => setCourses(res.data))
      .catch((err) => console.error("Failed to fetch courses:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleDeleteCourse = async (courseId) => {
    try {
      await api.delete(`/courses/${courseId}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });

      setCourses((prev) => prev.filter((c) => c.id !== courseId));
    } catch (err) {
      console.error("Failed to delete course", err);
    }
  };

  if (loading) return <p className="text-center mt-8">Loading courses...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Courses</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white shadow-md rounded-xl p-5 border hover:shadow-xl hover:-translate-y-1 transition-all duration-200 relative cursor-pointer"
            onClick={() => navigate(`/courses/${course.id}`)}
          >
            <h2 className="text-xl font-semibold mb-2 text-blue-700">{course.title}</h2>
            <p className="text-gray-600">{course.description}</p>

            {isAdmin && (
              <div className="flex justify-center gap-3 mt-4">
                <Link
                  to={`/courses/${course.id}/edit`}
                  onClick={(e) => e.stopPropagation()}
                  className="px-3 py-1.5 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
                >
                  Edit
                </Link>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(course.id);
                  }}
                  className="px-3 py-1.5 text-sm bg-gray-200 text-white rounded-md hover:bg-red-600 transition"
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
          onClick={() => navigate("/add-course")}
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded mt-6 hover:bg-blue-700 transition"
        >
          Add Course
        </button>
      )}
    </div>
  );
}

export default Courses;