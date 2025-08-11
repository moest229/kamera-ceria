const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const snap = document.getElementById('snap');
const ctx = canvas.getContext('2d');

let currentFilter = 'none';
let currentFrame = 'none';

// Aktifkan kamera
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    video.srcObject = stream;
  })
  .catch(err => {
    alert("Kamera tidak bisa diakses: " + err);
  });

// Ambil foto
snap.addEventListener('click', () => {
  ctx.filter = currentFilter;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  applyFrame();
});

// Terapkan filter
function applyFilter(filter) {
  currentFilter = filter;
  video.style.filter = filter;
}

// Terapkan bingkai
function setFrame(frame) {
  currentFrame = frame;
  canvas.className = ''; // reset
  if (frame === 'stars') canvas.classList.add('frame-stars');
  if (frame === 'hearts') canvas.classList.add('frame-hearts');
  if (frame === 'rainbow') canvas.classList.add('frame-rainbow');
}

function applyFrame() {
  // Frame sudah diterapkan lewat CSS class
}