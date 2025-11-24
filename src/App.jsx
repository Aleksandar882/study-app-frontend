import './App.css'

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Lessons from './pages/Lessons';
import LessonDetail from "./pages/LessonDetail.jsx";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AddCourse from "./pages/AddCourse";
import AddLesson from './pages/AddLesson.jsx';
import EditCourse from './pages/EditCourse.jsx';
import EditLesson from './pages/EditLesson.jsx';

function App() {
  return (
      <div className="min-h-screen flex flex-col bg-blue-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:courseId" element={<Lessons />} />
            <Route path="/lessons/:lessonId" element={<LessonDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/add-course" element={<AddCourse />} />
            <Route path="/add-lesson" element={<AddLesson />} />
            <Route path="/courses/:id/edit" element={<EditCourse />} />
            <Route path="/lessons/:id/edit" element={<EditLesson />} />
          </Routes>
        </main>
        <Footer />
      </div>
  );
}

export default App;
