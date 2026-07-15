import { useState } from "react";

function AudioPlaylist({ tracks }) {
  const [currentTrack, setCurrentTrack] = useState(tracks[0]);

  return (
    <div>
      <h2>🎧 Lesson Audio</h2>

      <div style={{ marginBottom: "20px" }}>
        {tracks.map((track) => (
          <button
            key={track.name}
            onClick={() => setCurrentTrack(track)}
            style={{
              display: "block",
              width: "100%",
              marginBottom: "10px",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            ▶ {track.name}
          </button>
        ))}
      </div>

      <h3>Now Playing</h3>

      <p>{currentTrack.name}</p>

      <audio
        controls
        src={currentTrack.file}
        style={{ width: "100%" }}
      />
    </div>
  );
}

export default AudioPlaylist;