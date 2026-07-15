import { useState, useRef } from "react";

function AudioPlaylist({ tracks }) {
  const [currentTrack, setCurrentTrack] = useState(tracks[0]);
  const audioRef = useRef(null);

  const handleTrackChange = (track) => {
    setCurrentTrack(track);

    // Wait for React to update the audio source
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.load();
        audioRef.current.play();
      }
    }, 0);
  };

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-bold text-red-700">
        🎧 Lesson Audio
      </h2>

      <div className="space-y-3">
        {tracks.map((track) => (
          <button
            key={track.name}
            onClick={() => handleTrackChange(track)}
            className={`w-full rounded-xl px-4 py-3 text-left font-semibold transition ${
              currentTrack.name === track.name
                ? "bg-red-700 text-white"
                : "bg-gray-100 hover:bg-red-100"
            }`}
          >
            ▶ {track.name}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-gray-50 p-4 shadow">
        <h3 className="mb-2 text-lg font-bold">
          Now Playing
        </h3>

        <p className="mb-3 text-red-700 font-semibold">
          🎵 {currentTrack.name}
        </p>

        <audio
          ref={audioRef}
          controls
          src={currentTrack.file}
          className="w-full"
        />
      </div>
    </div>
  );
}

export default AudioPlaylist;