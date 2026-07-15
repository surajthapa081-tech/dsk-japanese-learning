const fs = require("fs");
const path = require("path");

const projectRoot = path.join(__dirname, "..");
const audioRoot = path.join(projectRoot, "public", "audio");
const pdfRoot = path.join(projectRoot, "public", "pdfs");
const outputFile = path.join(projectRoot, "src", "data", "lessons.js");

function naturalSort(a, b) {
  return a.localeCompare(b, undefined, {
    numeric: true,
    sensitivity: "base",
  });
}

const lessonFolders = fs
  .readdirSync(audioRoot)
  .filter((folder) => {
    return fs.statSync(path.join(audioRoot, folder)).isDirectory();
  })
  .sort(naturalSort);

const lessons = [];

lessonFolders.forEach((folder, index) => {
  const pdfPath = `/pdfs/${folder}.pdf`;

  const audioFiles = fs
    .readdirSync(path.join(audioRoot, folder))
    .filter((file) => file.toLowerCase().endsWith(".mp3"))
    .sort(naturalSort);

  const audio = audioFiles.map((file) => {
    const match = file.match(/(\d+)\.mp3$/);

    let cdName = path.parse(file).name;

    if (match) {
      cdName = `CD${match[1].padStart(2, "0")}`;
    }

    return {
      name: cdName,
      file: `/audio/${folder}/${file}`,
    };
  });

  lessons.push({
    id: index + 1,
    title: folder.replace("Lesson", "Lesson "),
    pdf: pdfPath,
    audio,
  });
});

const fileContent = `const lessons = ${JSON.stringify(
  lessons,
  null,
  2
)};

export default lessons;
`;

fs.writeFileSync(outputFile, fileContent);

console.log("");
console.log("✅ lessons.js generated successfully!");
console.log("");

lessons.forEach((lesson) => {
  console.log(
    `${lesson.title.padEnd(12)}  ${lesson.audio.length} audio files`
  );
});

console.log("");
console.log(`Total Lessons : ${lessons.length}`);

const totalAudio = lessons.reduce(
  (sum, lesson) => sum + lesson.audio.length,
  0
);

console.log(`Total Audio   : ${totalAudio}`);
console.log("");