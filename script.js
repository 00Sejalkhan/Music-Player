// Playlist Data (Local images/ & music/ folders inside MusicPlayer)
const songs = [
  {
    title: "Love Is Blind",
    artist: "Jung kook",
    cover: "images/blind.jpeg",
    src: "music/blind.mpeg" },
  {
    title: "Daynamite",
    artist: "BTS",
    cover: "images/daynamite.jpeg",
    src: "music/daynamite.mpeg "
  },

  {
    title: "Body to Body",
    artist: "BTS",
    cover: "images/body.jpeg",
    src: "music/body.mpeg"
  },

  {
    title: "Still With You",
    artist: "JUNG KOOK",
    cover: " images/stillwithyou.jpeg",
    src: " music/stillwithyou.mpeg"
  },

  {
    title: "YES OR NO",
    artist: "JUNG KOOK",
    cover: " images/yesorno.jpeg",
    src: " music/yes.mpeg"
  },

{
  title:"TUM HE HO",
  artist:"arijitsingh & Aashiqui2",
  cover:" images/tumheho.jpeg",
  src: "music/tumheho.mpeg "
},

{
  title:"APT",
  artist:"Rose & BrunoMars ",
  cover:"images/APT.jpeg",
  src:"music/APT.mpeg"
}

];

// DOM Elements
const audio = document.getElementById("audioPlayer");
const bgBlur = document.getElementById("bgBlur");
const carouselContainer = document.getElementById("carouselContainer");
const miniCover = document.getElementById("miniCover");
const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");
const currentTimeEl = document.getElementById("currentTime");
const totalDurationEl = document.getElementById("totalDuration");
const progressContainer = document.getElementById("progressContainer");
const progressBar = document.getElementById("progressBar");

const playPauseBtn = document.getElementById("playPauseBtn");
const playPauseIcon = document.getElementById("playPauseIcon");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const autoplayBtn = document.getElementById("autoplayBtn");
const playlistToggleBtn = document.getElementById("playlistToggleBtn");
const playlistDrawer = document.getElementById("playlistDrawer");
const playlistList = document.getElementById("playlistList");
const playlistCount = document.getElementById("playlistCount");

const muteBtn = document.getElementById("muteBtn");
const volumeIcon = document.getElementById("volumeIcon");
const volumeSlider = document.getElementById("volumeSlider");

// State
let currentIndex = 0;
let isPlaying = false;
let isAutoplay = true;
let previousVolume = 0.8;

function init() {
  audio.volume = previousVolume;
  renderCarousel();
  renderPlaylist();
  loadSong(currentIndex, false);
}

function renderCarousel() {
  carouselContainer.innerHTML = "";
  songs.forEach((song, index) => {
    const card = document.createElement("div");
    card.className = "album-card";
    card.dataset.index = index;

    const img = document.createElement("img");
    img.src = song.cover;
    img.alt = song.title;
    img.onerror = () => {
      console.warn("Image failed to load:", song.cover);
    };

    const caption = document.createElement("div");
    caption.className = "card-caption";
    caption.innerHTML = `
      <h3>${song.artist}</h3>
      <p>${song.title}</p>
    `;

    card.appendChild(img);
    card.appendChild(caption);

    card.addEventListener("click", () => {
      if (index === currentIndex) {
        togglePlayPause();
      } else {
        currentIndex = index;
        loadSong(currentIndex, true);
      }
    });
    carouselContainer.appendChild(card);
  });
}

function updateCarouselPositions() {
  const cards = document.querySelectorAll(".album-card");
  const total = songs.length;

  cards.forEach((card, index) => {
    card.classList.remove("center", "left-1", "right-1", "left-2", "right-2", "hidden-card");
    const diff = (index - currentIndex + total) % total;

    if (diff === 0) card.classList.add("center");
    else if (diff === 1) card.classList.add("right-1");
    else if (diff === 2) card.classList.add("right-2");
    else if (diff === total - 1) card.classList.add("left-1");
    else if (diff === total - 2) card.classList.add("left-2");
    else card.classList.add("hidden-card");
  });
}

function loadSong(index, autoStart = true) {
  const song = songs[index];
  songTitle.textContent = song.title;
  songArtist.textContent = song.artist;
  miniCover.src = song.cover;
  bgBlur.style.backgroundImage = `url("${encodeURI(song.cover)}")`;
  audio.src = song.src;

  progressBar.style.width = "0%";
  currentTimeEl.textContent = "0:00";
  totalDurationEl.textContent = "0:00";

  updateCarouselPositions();
  updatePlaylistHighlight();

  if (autoStart) {
    playSong();
  }
}

function playSong() {
  audio.play().catch((err) => {
    console.error("Audio playback failed:", err);
  });
  isPlaying = true;
  playPauseIcon.classList.replace("fa-play", "fa-pause");
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playPauseIcon.classList.replace("fa-pause", "fa-play");
}

function togglePlayPause() {
  if (isPlaying) pauseSong();
  else playSong();
}

function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex, true);
}

function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex, true);
}

function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

audio.addEventListener("loadedmetadata", () => {
  totalDurationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    const percent = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = `${percent}%`;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  }
});

progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  if (audio.duration) {
    audio.currentTime = (clickX / width) * audio.duration;
  }
});

audio.addEventListener("ended", () => {
  if (isAutoplay) nextSong();
  else {
    pauseSong();
    progressBar.style.width = "0%";
  }
});

autoplayBtn.addEventListener("click", () => {
  isAutoplay = !isAutoplay;
  autoplayBtn.classList.toggle("active-toggle", isAutoplay);
  autoplayBtn.title = isAutoplay ? "Autoplay: ON" : "Autoplay: OFF";
});

function renderPlaylist() {
  playlistCount.textContent = `${songs.length} Tracks`;
  playlistList.innerHTML = "";

  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.className = "playlist-item";
    li.dataset.index = index;
    li.innerHTML = `
      <div class="playlist-item-info">
        <img src="${song.cover}" alt="${song.title}" />
        <div>
          <h5>${song.title}</h5>
          <p>${song.artist}</p>
        </div>
      </div>
      <i class="fa-solid fa-play"></i>
    `;
    li.addEventListener("click", () => {
      currentIndex = index;
      loadSong(currentIndex, true);
    });
    playlistList.appendChild(li);
  });
}

function updatePlaylistHighlight() {
  document.querySelectorAll(".playlist-item").forEach((item, idx) => {
    item.classList.toggle("active", idx === currentIndex);
  });
}

playlistToggleBtn.addEventListener("click", () => {
  playlistDrawer.classList.toggle("open");
  playlistToggleBtn.classList.toggle("active-toggle");
});

volumeSlider.addEventListener("input", (e) => {
  const val = parseFloat(e.target.value);
  audio.volume = val;
  audio.muted = val === 0;
  updateVolumeIcon(val);
});

muteBtn.addEventListener("click", () => {
  if (audio.muted || audio.volume === 0) {
    audio.muted = false;
    audio.volume = previousVolume || 0.8;
    volumeSlider.value = audio.volume;
  } else {
    previousVolume = audio.volume;
    audio.muted = true;
    volumeSlider.value = 0;
  }
  updateVolumeIcon(audio.muted ? 0 : audio.volume);
});

function updateVolumeIcon(vol) {
  volumeIcon.className = "fa-solid";
  if (vol === 0) volumeIcon.classList.add("fa-volume-xmark");
  else if (vol < 0.5) volumeIcon.classList.add("fa-volume-low");
  else volumeIcon.classList.add("fa-volume-high");
}

playPauseBtn.addEventListener("click", togglePlayPause);
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

init();


