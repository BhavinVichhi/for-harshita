const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  },
  { threshold: 0.15 }
);

sections.forEach((section) => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(16px)';
  section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(section);
});

// Set your starting date (YYYY-MM-DDTHH:MM:SS)
const startDate = new Date('2026-07-07T19:30:00');

function updateElapsedCounter() {
  const now = new Date();
  if (now < startDate) return;

  // 1. Calculate full calendar months passed
  let months =
    (now.getFullYear() - startDate.getFullYear()) * 12 +
    (now.getMonth() - startDate.getMonth());

  // Anchor date after adding full months
  let anchor = new Date(startDate);
  anchor.setMonth(startDate.getMonth() + months);

  // If the current day/time hasn't reached the start day/time this month, step back 1 month
  if (anchor > now) {
    months--;
    anchor = new Date(startDate);
    anchor.setMonth(startDate.getMonth() + months);
  }

  // 2. Calculate remaining days, hours, and seconds since the month anchor
  const diffMs = now - anchor;
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const seconds = Math.floor((diffMs / 1000) % 60);

  document.getElementById('months').textContent = months;
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('seconds').textContent = seconds;
}

updateElapsedCounter();
setInterval(updateElapsedCounter, 1000);
const floatingBg = document.getElementById('floating-bg');
const symbols = ['💖', '✨', '💕', '✦', '💗', '⋆'];

function createFloatingElement() {
  if (!floatingBg) return;

  const item = document.createElement('span');
  item.classList.add('floating-item');
  item.textContent = symbols[Math.floor(Math.random() * symbols.length)];

  // Random horizontal position, size, and rise duration
  item.style.left = Math.random() * 100 + 'vw';
  item.style.fontSize = Math.random() * 14 + 14 + 'px'; // 14px to 28px
  const duration = Math.random() * 6 + 7; // 7s to 13s
  item.style.animationDuration = duration + 's';

  floatingBg.appendChild(item);

  // Clean up element after animation completes so memory stays light
  setTimeout(() => {
    item.remove();
  }, duration * 1000);
}

// Spawn a new heart or sparkle every 700ms
setInterval(createFloatingElement, 700);

const typewriterEl = document.getElementById('typewriter-text');

const notes = [
  "A smol smol gift for my pretty lady 💖",
  "Thank you for filling my life with laughter, warmth, and magic. ✨",
  "Here's to every memory we've made—and all the ones still ahead. 💕"
];

let noteIndex = 0;
let charIndex = 0;
let isDeleting = false;

function runTypewriter() {
  if (!typewriterEl) return;

  const currentNote = notes[noteIndex];

  if (!isDeleting) {
    // Typing forward
    typewriterEl.textContent = currentNote.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentNote.length) {
      // Pause at the end of the sentence before deleting
      isDeleting = true;
      setTimeout(runTypewriter, 2500);
      return;
    }
    setTimeout(runTypewriter, 55);
  } else {
    // Erasing back smoothly
    typewriterEl.textContent = currentNote.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      noteIndex = (noteIndex + 1) % notes.length;
      setTimeout(runTypewriter, 400);
      return;
    }
    setTimeout(runTypewriter, 28);
  }
}

runTypewriter();

function makeDraggable(sticker) {
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  sticker.addEventListener('pointerdown', (e) => {
    isDragging = true;
    sticker.classList.add('dragging');
    sticker.setPointerCapture(e.pointerId);

    // Measure pointer offset relative to sticker's current position
    const rect = sticker.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
  });

  sticker.addEventListener('pointermove', (e) => {
    if (!isDragging) return;

    // Convert viewport coordinates to full-page coordinates
    const newLeft = e.clientX + window.scrollX - offsetX;
    const newTop = e.clientY + window.scrollY - offsetY;

    sticker.style.left = newLeft + 'px';
    sticker.style.top = newTop + 'px';
  });

  const stopDragging = (e) => {
    if (!isDragging) return;
    isDragging = false;
    sticker.classList.remove('dragging');
    if (sticker.hasPointerCapture(e.pointerId)) {
      sticker.releasePointerCapture(e.pointerId);
    }
  };

  sticker.addEventListener('pointerup', stopDragging);
  sticker.addEventListener('pointercancel', stopDragging);
}

function placeRandomStickers() {
  const stickerLayer = document.getElementById('sticker-layer');
  if (!stickerLayer) return;

  const pageHeight = document.documentElement.scrollHeight;
  stickerLayer.style.height = pageHeight + 'px';
  stickerLayer.innerHTML = '';

  const stickers = ['🧸', '💌', '🍓', '🎀', '🌸', '🪐', '🎧', '📸', '🦋', '🌷', '🍭', '☁️'];
  const totalStickers = 14;

  for (let i = 0; i < totalStickers; i++) {
    const sticker = document.createElement('span');
    sticker.classList.add('page-sticker');
    sticker.textContent = stickers[Math.floor(Math.random() * stickers.length)];

    const sectionHeight = (pageHeight - 180) / totalStickers;
    const topPos = 80 + i * sectionHeight + Math.random() * (sectionHeight * 0.5);

    const isLeft = i % 2 === 0;
    const leftPos = isLeft
      ? 2 + Math.random() * 12
      : 84 + Math.random() * 11;

    const tilt = Math.floor(Math.random() * 36) - 18;
    sticker.style.top = topPos + 'px';
    sticker.style.left = leftPos + '%';
    sticker.style.setProperty('--tilt', tilt + 'deg');
    sticker.style.animationDelay = (Math.random() * 3).toFixed(2) + 's';

    makeDraggable(sticker);
    stickerLayer.appendChild(sticker);
  }
}

window.addEventListener('load', placeRandomStickers);

