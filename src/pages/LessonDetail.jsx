import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

function LessonDetail() {
  const { lessonId } = useParams();
  const [lesson, setLesson] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user")) || null;

  useEffect(() => {
    api.get(`/lessons/${lessonId}`)
      .then(res => setLesson(res.data))
      .catch(err => console.error("Failed to fetch lesson:", err));

    if (user) {
      api.get("/userprogress/me", {
        headers: { Authorization: `Bearer ${user.token}` },
      })
        .then(res => {
          const progress = res.data.find(p => p.lessonId === parseInt(lessonId));
          if (progress) setCompleted(true);
        })
        .catch(() => console.log("No progress found"));
    }
  }, [lessonId, user?.token]);

 const renderFormattedContent = (content) => {
  // Split by code blocks including the language (```lang)
  const parts = content.split(/```/g);

  return parts.map((part, index) => {
    // Odd parts are code blocks
    if (index % 2 === 1) {
      // Detect language tag on the first line
      const firstLine = part.split("\n")[0].trim();
      let language = "javascript"; // default

      if (firstLine.match(/^[a-zA-Z]+$/)) {
        language = firstLine.toLowerCase();
        part = part.replace(firstLine, ""); // remove lang tag
      }

      return (
        <SyntaxHighlighter
          key={index}
          language={language}
          style={oneDark}
          customStyle={{
            borderRadius: "10px",
            padding: "15px",
            margin: "20px 0"
          }}
        >
          {part.trim()}
        </SyntaxHighlighter>
      );
    }

    // Even parts → text
    return (
      <p key={index} className="my-3 text-gray-800 leading-relaxed whitespace-pre-line">
        {part}
      </p>
    );
  });
};

  const handleFinishLesson = () => {
    if (!user) return;

    api.post(`/userprogress/complete/${lessonId}`, {}, {
      headers: { Authorization: `Bearer ${user.token}` },
    })
      .then(() => {
        setCompleted(true);
        setMessage("🎉 Lesson completed!");
      })
      .catch(err => {
        if (err.response?.status === 400) {
          setMessage("✅ You’ve already completed this lesson!");
        } else {
          setMessage("❌ Failed to mark lesson as complete.");
        }
      });
  };

  if (!lesson) return <p className="text-center mt-8">Loading lesson...</p>;

  return (
    <div className="min-h-screen p-6 bg-blue-50 flex flex-col items-center">
      <div className="max-w-3xl bg-white p-6 rounded-xl shadow text-left">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">
          {lesson.order}. {lesson.title}
          {completed && <span className="ml-2 text-green-600">✅</span>}
        </h1>
        {renderFormattedContent(lesson.content)}

        {user && !completed && (
          <button
            onClick={handleFinishLesson}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Finish Lesson
          </button>
        )}

        {message && <p className="mt-4 text-gray-700">{message}</p>}
      </div>
    </div>
  );
}

export default LessonDetail;