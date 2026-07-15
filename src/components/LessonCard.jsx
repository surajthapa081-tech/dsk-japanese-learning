import { Link } from "react-router-dom";

function LessonCard({ lesson }) {
  return (
    <Link to={`/lesson/${lesson.id}`} className="group block h-full">
      <div
        className="
          bg-white
          rounded-3xl
          border
          border-gray-200
          shadow-lg
          hover:shadow-2xl
          hover:-translate-y-3
          transition-all
          duration-300
          p-6
          h-full
          overflow-hidden
          relative
        "
      >

        {/* Red Accent */}
        <div className="absolute top-0 left-0 w-full h-2 bg-red-700"></div>


        {/* Header */}
        <div className="flex justify-between items-center mb-6 mt-2">

          <div
            className="
              text-6xl
              group-hover:scale-110
              transition-transform
              duration-300
            "
          >
            🇯🇵
          </div>


          <div
            className="
              bg-red-700
              text-white
              text-xs
              font-bold
              px-4
              py-2
              rounded-full
            "
          >
            LESSON {lesson.id}
          </div>

        </div>


        {/* Title */}
        <h2
          className="
            text-2xl
            font-bold
            text-gray-800
            mb-6
          "
        >
          {lesson.title}
        </h2>



        {/* Features */}

        <div className="space-y-3 mb-8">

          <div
            className="
              flex
              items-center
              gap-3
              bg-gray-50
              rounded-lg
              p-3
              text-gray-700
            "
          >
            📄
            <span>PDF Lesson Notes</span>
          </div>


          <div
            className="
              flex
              items-center
              gap-3
              bg-gray-50
              rounded-lg
              p-3
              text-gray-700
            "
          >
            🎧
            <span>Audio Practice</span>
          </div>


        </div>



        {/* Button */}

        <div
          className="
            bg-red-700
            text-white
            text-center
            py-3
            rounded-xl
            font-semibold
            group-hover:bg-red-800
            transition
          "
        >
          Start Lesson →
        </div>


      </div>
    </Link>
  );
}

export default LessonCard;