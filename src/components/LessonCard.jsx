import { Link } from "react-router-dom";

function LessonCard({ lesson }) {
  return (
    <Link
      to={`/lesson/${lesson.id}`}
      className="block"
    >
      <div
        className="
          bg-white
          rounded-2xl
          shadow-lg
          p-8
          text-center
          transition-all
          duration-300
          hover:bg-red-700
          hover:text-white
          hover:scale-105
          active:scale-95
          cursor-pointer
          select-none
        "
      >
        <div className="text-6xl mb-4">📘</div>

        <h2 className="text-2xl font-bold">
          {lesson.title}
        </h2>

        <p className="mt-3 text-lg">
          Touch to Study
        </p>
      </div>
    </Link>
  );
}

export default LessonCard;