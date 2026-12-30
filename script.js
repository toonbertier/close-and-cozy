const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Sluit' : 'Menu';
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
    });
  });
}


// Get Close & Cozy radio: drop MP3s in assets/audio with these file names.
const tracks = [
  { title: 'Almost Like Being in Love', artist: 'Jazz · live', src: 'assets/audio/01-almost-like-being-in-love.mp3' },
  { title: 'So Easy (To Fall in Love)', artist: 'Soul · live', src: 'assets/audio/02-so-easy.mp3' },
  { title: 'Smooth Operator', artist: 'Soul · live', src: 'assets/audio/03-smooth-operator.mp3' },
  { title: "How Come U Don't Call Me Anymore", artist: 'Funk · live', src: 'assets/audio/04-how-come-u-dont-call-me.mp3' },
  { title: 'Virtual Insanity', artist: 'Funk · live', src: 'assets/audio/05-virtual-insanity.mp3' },
  { title: 'Goodbye Yellow Brick Road', artist: 'Pop · live', src: 'assets/audio/06-goodbye-yellow-brick-road.mp3' },
];

const radio = document.querySelector('.radio');
if (radio) {
  const audio = document.getElementById('radio-audio');
  const playBtn = document.getElementById('radio-play');
  const seek = document.getElementById('radio-seek');
  const titleEl = document.getElementById('radio-title');
  const artistEl = document.getElementById('radio-artist');
  const currentEl = document.getElementById('radio-current');
  const durationEl = document.getElementById('radio-duration');
  const statusEl = document.getElementById('radio-status');
  let index = 0;

  const fmt = (s) => {
    if (!isFinite(s)) return '0:00';
    const m = Math.floor(s / 60);
    return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  };

  const setProgress = (pct) => {
    seek.value = pct;
    seek.style.setProperty('--pct', `${pct}%`);
  };

  const load = (i, autoplay) => {
    index = (i + tracks.length) % tracks.length;
    const t = tracks[index];
    audio.src = t.src;
    titleEl.textContent = t.title;
    artistEl.textContent = `Get Close & Cozy · ${t.artist}`;
    statusEl.textContent = `${index + 1} / ${tracks.length}`;
    radio.classList.remove('is-unavailable');
    currentEl.textContent = '0:00';
    durationEl.textContent = '0:00';
    setProgress(0);
    if (autoplay) audio.play().catch(() => {});
  };

  playBtn.addEventListener('click', () => {
    if (!audio.src) load(index, false);
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  });
  document.getElementById('radio-prev').addEventListener('click', () => {
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    load(index - 1, !audio.paused);
  });
  document.getElementById('radio-next').addEventListener('click', () => load(index + 1, !audio.paused));

  audio.addEventListener('play', () => { radio.classList.add('is-playing'); playBtn.setAttribute('aria-label', 'Pauzeren'); });
  audio.addEventListener('pause', () => { radio.classList.remove('is-playing'); playBtn.setAttribute('aria-label', 'Afspelen'); });
  audio.addEventListener('ended', () => load(index + 1, true));
  audio.addEventListener('loadedmetadata', () => { durationEl.textContent = fmt(audio.duration); });
  audio.addEventListener('timeupdate', () => {
    currentEl.textContent = fmt(audio.currentTime);
    if (audio.duration) setProgress((audio.currentTime / audio.duration) * 100);
  });
  audio.addEventListener('error', () => {
    radio.classList.remove('is-playing');
    radio.classList.add('is-unavailable');
    statusEl.textContent = 'Opname volgt binnenkort';
  });
  seek.addEventListener('input', () => {
    setProgress(seek.value);
    if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
  });

  load(0, false);
}
