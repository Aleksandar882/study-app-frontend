import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full text-center p-6">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">
        Welcome to StudyApp 📘
      </h1>
      <p className="text-gray-700 mb-8 max-w-md">
        Learn programming with easy-to-follow lessons in C#, React, and more.
      </p>
      <Link
        to="/courses"
        className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700 transition"
      >
        View Courses
      </Link>
    </div>
  );
}

export default Home;