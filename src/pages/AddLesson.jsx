import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useLocation, useNavigate } from "react-router-dom";
import {useAuth} from "../context/AuthContext";


export default function AddLesson() {
    const navigate = useNavigate();
    const location = useLocation();
    const preSelectedCourseId = location.state?.courseId || "";
    const [courses, setCourses] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [order, setOrder] = useState(1);
    const [courseId, setCourseId] = useState(preSelectedCourseId);
    const {user} = useAuth();

    useEffect(() => {
        api.get("/courses")
            .then(response => setCourses(response.data))
            .catch(err => console.error(err));
    }, []);

    useEffect(() => {
        if (!courseId) return;

        api.get(`/courses/${courseId}`)
            .then(res => {
                const lessons = res.data.lessons || [];
                const maxOrder = lessons.length > 0 ? Math.max(...lessons.map(l => l.order)) : 0;
                setOrder(maxOrder + 1);
            })
            .catch(err => console.error(err));
    }, [courseId]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const dto = {
            title,
            content,
            order,
            courseId: parseInt(courseId)
        };

        try {
            await api.post("/lessons", dto, {headers: {Authorization: `Bearer ${user.token}`}});
            navigate(`/courses/${courseId}`);
            setTitle("");
            setContent("");
            setOrder(1);
            setCourseId("");
        } catch (error) {
            console.error(error);
            alert("Error creating lesson");
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-10 p-6 border rounded-xl shadow">
            <h1 className="text-2xl font-bold mb-6 text-center">Add Lesson</h1>

            <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                    <label className="block font-semibold mb-1">Select Course</label>
                    <select
                        className="w-full border p-2 rounded"
                        value={courseId}
                        onChange={(e) => setCourseId(e.target.value)}
                        required
                    >
                        <option value="">-- Choose a course --</option>
                        {courses.map(course => (
                            <option key={course.id} value={course.id}>
                                {course.title}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block font-semibold mb-1">Lesson Title</label>
                    <input
                        type="text"
                        className="w-full border p-2 rounded"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label className="block font-semibold mb-1">Order</label>
                    <input
                        type="number"
                        className="w-full border p-2 rounded"
                        value={order}
                        onChange={(e) => setOrder(e.target.value)}
                        required
                        min="1"
                    />
                </div>

                <div>
                    <label className="block font-semibold mb-1">Lesson Content</label>
                    <textarea
                        className="w-full border p-2 rounded h-40"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    Add Lesson
                </button>
            </form>
        </div>
    );
}