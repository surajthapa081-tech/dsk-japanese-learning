import { useParams, Link } from "react-router-dom";
import PDFViewer from "../components/PDFViewer";
import lessons from "../data/lessons";
import AudioPlaylist from "../components/AudioPlaylist";
import LessonNavigation from "../components/LessonNavigation";
import "./Lesson.css";

function Lesson() {
  const { id } = useParams();

  const lesson = lessons.find(
    (item) => item.id === Number(id)
  );

  if (!lesson) {
    return <h2>Lesson not found.</h2>;
  }

  return (
    <div className="lesson-container">
      <div className="lesson-header">
        <Link to="/">⬅ Back to Home</Link>
        <h1 className="lesson-title">📘 {lesson.title}</h1>
      </div>

      <div className="lesson-content">
        <div className="pdf-section">
          <PDFViewer file={lesson.pdf} />
        </div>

        <div className="audio-section">
          <AudioPlaylist tracks={lesson.audio} />
        </div>
      </div>

      <div className="lesson-footer">
  <LessonNavigation
    currentLesson={lesson.id}
    totalLessons={lessons.length}
  />
</div>
    </div>
  );
}

export default Lesson;