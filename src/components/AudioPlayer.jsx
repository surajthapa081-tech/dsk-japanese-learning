function AudioPlayer({ audio }) {

  return (
    <div className="audio-player">

      <h3>
        🎧 {audio.name}
      </h3>

      <audio controls>
        <source
          src={audio.file}
          type="audio/mp3"
        />

        Your browser does not support audio.
      </audio>

    </div>
  );
}

export default AudioPlayer;