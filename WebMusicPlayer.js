const songs = [
  { title: "Song 1", artist: "Artist A", src: "song1.mp3", duration: "3:45" },
  { title: "Song 2", artist: "Artist B", src: "song2.mp3", duration: "4:20" },
  { title: "Song 3", artist: "Artist C", src: "song3.mp3", duration: "2:58" }
];
const playlist = document.getElementById("playlist");
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
let currentSongIndex = 0;
let isPlaying = false;
songs.forEach((song, index) => {
  const li = document.createElement("li");
  li.textContent = `${song.title} - ${song.artist} (${song.duration})`;
  li.addEventListener("click", () => {
    loadSong(index);
    playSong();
  });
  playlist.appendChild(li);
});

function loadSong(index) {
  currentSongIndex = index;
  audio.src = songs[index].src;

  document.querySelectorAll(".playlist li").forEach((li, i) => {
    li.classList.toggle("active", i === index);
  });
}

function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸ Pause";
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.textContent = "▶ Play";
}

playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

nextBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(currentSongIndex);
  playSong();
});

prevBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(currentSongIndex);
  playSong();
});

audio.addEventListener("timeupdate", () => {
  progress.max = audio.duration;
  progress.value = audio.currentTime;
});

progress.addEventListener("input", () => {
  audio.currentTime = progress.value;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

loadSong(currentSongIndex);
