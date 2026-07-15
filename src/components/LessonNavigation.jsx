import { Link } from "react-router-dom";

function LessonNavigation({ currentLesson, totalLessons }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: "30px",
        paddingTop: "20px",
        borderTop: "1px solid #ddd",
      }}
    >
      <div>
        {currentLesson > 1 ? (
          <Link to={`/lesson/${currentLesson - 1}`}>
            ⬅ Previous Lesson
          </Link>
        ) : (
          <span />
        )}
      </div>

      <div>
        {currentLesson < totalLessons ? (
          <Link to={`/lesson/${currentLesson + 1}`}>
            Next Lesson ➡
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}

export default LessonNavigation;