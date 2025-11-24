import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center shadow">
      <Link to="/" className="text-2xl font-bold">
        StudyApp
      </Link>

      <div className="flex items-center gap-4">


        {user ? (
          <>
            <span className="font-semibold">Hi, {user.username}</span>
            <Link to="/courses" className="hover:underline">
              Courses
            </Link>
            { isAdmin && (<Link
              to="/add-course"
              className="hover:underline"
            >
              Add Course
            </Link>
            )}
            { isAdmin && (
            <Link to="/add-lesson" className="hover:underline">
              Add Lesson
            </Link>
            )}
            <button
              onClick={handleLogout}
              className="hover:underline"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/courses" className="hover:underline">
              Courses
            </Link>
            <Link to="/login" className="hover:underline">
              Login
            </Link>
            <Link to="/register" className="hover:underline">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
