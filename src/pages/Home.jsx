import lessons from "../data/lessons";
import LessonCard from "../components/LessonCard";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 px-8 py-10">
      <h1 className="text-5xl font-bold text-center text-red-700">
        🇯🇵 DSK Japanese Learning
      </h1>

      <p className="text-center text-xl text-gray-600 mt-4 mb-10">
        Touch a lesson to begin.
      </p>

      <div className="grid grid-cols-5 gap-6">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}

export default Home;