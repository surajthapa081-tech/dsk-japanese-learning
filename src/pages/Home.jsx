import lessons from "../data/lessons";
import LessonCard from "../components/LessonCard";

function Home() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto px-8 py-10">

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-red-700">
            🇯🇵 DSK Japanese Learning
          </h1>

          <p className="mt-4 text-xl text-gray-600">
            Select a lesson to begin studying.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>

      </div>
    </div>
  );
}

export default Home;