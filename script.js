// ========== CONFIG ==========
const CONFIG = {
  password: "bubu",           // change this password
  birthdayDate: "2026-12-13T00:00:00+05:30"
};

// ========== LETTERS ==========
const LETTERS = {
  1: `
    <p class="handwritten">My dearest Bubu,</p>
    <h2>If I could give you<br><em>one thing...</em></h2>
    <p class="letter-copy">It would be the ability to see yourself through my eyes. Then you'd understand how special you are, how your smile can turn an ordinary day into something beautiful, and how lucky I feel to have you in my life.</p>
    <p class="letter-copy">I hope this new year of your life brings you endless reasons to smile, dreams that come true, peaceful days, and all the happiness your heart can hold. Keep being your lovely, silly, wonderful self. Never forget that someone is always cheering for you, believing in you, and choosing you.</p>
    <p class="letter-copy">Thank you for being my favourite notification, my comfort, and my happiest thought. Today is all about you — and you deserve every bit of magic in it.</p>
    <p class="handwritten signoff">Always yours, <span>Harry ♡</span></p>
  `,
  2: `
    <p class="handwritten">Hey Bubu,</p>
    <h2>Another year of<br><em>you</em> in this world.</h2>
    <p class="letter-copy">I still remember the little things — the way you laugh at the silliest jokes, how your eyes light up when you're excited, and how just talking to you makes everything feel lighter.</p>
    <p class="letter-copy">You make ordinary days feel special. You make quiet moments feel warm. And somehow, you make me want to be a better version of myself every single day.</p>
    <p class="letter-copy">So on your birthday, I just want you to know: the world is luckier because you're in it. And so am I. Happy Birthday, my favourite person.</p>
    <p class="handwritten signoff">With all my love, <span>Harry ♡</span></p>
  `,
  3: `
    <p class="handwritten">A little wish for you,</p>
    <h2>May this year be<br><em>softer</em> than the last.</h2>
    <p class="letter-copy">May your mornings be gentle, your evenings peaceful, and every random Tuesday feel a little more magical because you're in it.</p>
    <p class="letter-copy">May you get the kind of happiness that doesn't need a reason — the quiet kind, the silly kind, the kind that makes you smile at your phone for no reason.</p>
    <p class="letter-copy">And if the year ever feels heavy, remember there's someone who will always make space for you, cheer for you, and wait for your next message like it's the best part of the day.</p>
    <p class="handwritten signoff">Happy Birthday, Bubu. <span>Harry ♡</span></p>
  `
};

// ========== DOM ==========
const music = document.getElementById('bgMusic');
const soundToggle = document.getElementById('soundToggle');
const soundLabel = document.getElementById('soundLabel');
const soundIcon = document.getElementById('soundIcon');
const toast = document.getElementById('toast');
const passwordGate = document.getElementById('passwordGate');
const passwordInput = document.getElementById('passwordInput');
const unlockBtn = document.getElementById('unlockBtn');
const gateError = document.getElementById('gateError');
const envelope = document.getElementById('envelope');
const envelopeWrapper = document.getElementById('envelopeWrapper');
const letterCard = document.getElementById('letterCard');
const letterContent = document.getElementById('letterContent');
const letterOptions = document.getElementById('letterOptions');

let toastTimer;
let musicStarted = false;

// ========== TOAST ==========
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ========== PASSWORD ==========
function unlockSite() {
  const val = passwordInput.value.trim().toLowerCase();
  if (val === CONFIG.password) {
    passwordGate.classList.add('hidden');
    // try auto play after unlock (user gesture)
    tryPlayMusic();
    showToast('Welcome, Bubu ♡');
  } else {
    gateError.textContent = 'Wrong password... try again ♡';
    passwordInput.value = '';
    passwordInput.focus();
    setTimeout(() => gateError.textContent = '', 2200);
  }
}

unlockBtn.addEventListener('click', unlockSite);
passwordInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') unlockSite();
});

// Focus input on load
window.addEventListener('load', () => {
  setTimeout(() => passwordInput.focus(), 400);
});

// ========== MUSIC ==========
async function tryPlayMusic() {
  if (!music.paused) return;
  const voicePlayback = document.getElementById('voicePlayback');
  if (voicePlayback && !voicePlayback.paused) voicePlayback.pause();
  try {
    await music.play();
    musicStarted = true;
    updateSoundUI(true);
  } catch (e) {
    // autoplay blocked — wait for next user action
    showToast('Tap the ♫ button to play music');
  }
}

function updateSoundUI(playing) {
  if (playing) {
    soundLabel.textContent = 'Sound on';
    soundToggle.setAttribute('aria-label', 'Pause music');
    soundToggle.classList.add('playing');
    soundIcon.textContent = '♪';
  } else {
    soundLabel.textContent = 'Sound off';
    soundToggle.setAttribute('aria-label', 'Play music');
    soundToggle.classList.remove('playing');
    soundIcon.textContent = '♫';
  }
}

async function toggleMusic() {
  if (music.paused) {
    const voicePlayback = document.getElementById('voicePlayback');
    if (voicePlayback) voicePlayback.pause();
    try {
      await music.play();
      musicStarted = true;
      updateSoundUI(true);
    } catch (e) {
      showToast('Add your song as audio/music.mp3 to play music.');
    }
  } else {
    music.pause();
    updateSoundUI(false);
  }
}

soundToggle.addEventListener('click', toggleMusic);

// Keep music and voice mutually exclusive, even if playback is started elsewhere.
const voiceAudio = document.getElementById('voicePlayback');
music.addEventListener('play', () => {
  if (voiceAudio && !voiceAudio.paused) voiceAudio.pause();
  updateSoundUI(true);
});
if (voiceAudio) {
  voiceAudio.addEventListener('play', () => {
    if (!music.paused) music.pause();
    updateSoundUI(false);
  });
}

// Stop both audio tracks when the page is backgrounded, hidden, or being left.
function stopAllAudio() {
  music.pause();
  if (voiceAudio) voiceAudio.pause();
  updateSoundUI(false);
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopAllAudio();
});
window.addEventListener('pagehide', stopAllAudio);
window.addEventListener('blur', stopAllAudio);

// ========== BEGIN BUTTON ==========
document.getElementById('beginBtn').addEventListener('click', () => {
  document.getElementById('letter').scrollIntoView({ behavior: 'smooth' });
  if (music.paused) tryPlayMusic();
});

// ========== COUNTDOWN ==========
const target = new Date(CONFIG.birthdayDate).getTime();

function updateCountdown() {
  const diff = target - Date.now();
  if (diff <= 0) {
    document.getElementById('countdown').innerHTML = '<div class="birthday-live">IT’S YOUR DAY, BUBU! ♡</div>';
    document.getElementById('countdownNote').textContent = 'Today the whole world gets to celebrate you.';
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('days').textContent = String(d).padStart(2, '0');
  document.getElementById('hours').textContent = String(h).padStart(2, '0');
  document.getElementById('minutes').textContent = String(m).padStart(2, '0');
  document.getElementById('seconds').textContent = String(s).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ========== ENVELOPE + LETTERS (serialized transitions) ==========
let envelopeOpened = false;
let currentLetter = null;
let letterBusy = false;
let letterTimer = null;
const letterCloseButton = document.getElementById('letterClose');
const letterTabs = [...document.querySelectorAll('.letter-tab')];

envelope.addEventListener('click', () => {
  if (envelopeOpened || letterBusy) return;
  envelopeOpened = true;
  envelope.classList.add('open');
  letterBusy = true;
  letterTimer = setTimeout(() => {
    envelopeWrapper.style.display = 'none';
    letterOptions.hidden = false;
    letterCard.hidden = false;
    renderLetter(1);
  }, 650);
});

function renderLetter(num) {
  currentLetter = String(num);
  letterContent.innerHTML = LETTERS[num] || LETTERS[1];
  letterCard.hidden = false;
  letterCard.classList.remove('letter-closing', 'letter-opening');
  void letterCard.offsetWidth;
  letterCard.classList.add('letter-opening');
  letterTabs.forEach(tab => {
    const active = tab.dataset.letter === String(num);
    tab.classList.toggle('active', active);
    tab.disabled = active || letterBusy;
  });
  letterCloseButton.disabled = letterBusy;
  letterTimer = setTimeout(() => {
    letterCard.classList.remove('letter-opening');
    letterBusy = false;
    letterTabs.forEach(tab => tab.disabled = tab.dataset.letter === currentLetter);
    letterCloseButton.disabled = false;
  }, 430);
}

function switchLetter(num) {
  if (letterBusy || String(num) === currentLetter || !LETTERS[num]) return;
  letterBusy = true;
  letterTabs.forEach(tab => tab.disabled = true);
  letterCloseButton.disabled = true;
  letterCard.classList.remove('letter-opening');
  letterCard.classList.add('letter-closing');
  clearTimeout(letterTimer);
  letterTimer = setTimeout(() => {
    letterCard.hidden = true;
    letterCard.classList.remove('letter-closing');
    renderLetter(num);
  }, 250);
}

letterTabs.forEach(tab => tab.addEventListener('click', () => switchLetter(tab.dataset.letter)));
letterCloseButton.addEventListener('click', () => {
  if (letterBusy || letterCard.hidden) return;
  letterBusy = true;
  letterTabs.forEach(tab => tab.disabled = true);
  letterCloseButton.disabled = true;
  letterCard.classList.remove('letter-opening');
  letterCard.classList.add('letter-closing');
  clearTimeout(letterTimer);
  letterTimer = setTimeout(() => {
    letterCard.hidden = true;
    letterCard.classList.remove('letter-closing');
    letterBusy = false;
    letterTabs.forEach(tab => tab.disabled = false);
    letterCloseButton.disabled = false;
  }, 260);
});

// ========== PHOTO FRAME LIGHTBOX ==========
const photoCards = [...document.querySelectorAll('.photo-card')];
const photoLightbox = document.getElementById('photoLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
let activePhoto = 0;
function showPhoto(index) {
  activePhoto = (index + photoCards.length) % photoCards.length;
  const card = photoCards[activePhoto];
  const img = card.querySelector('img');
  lightboxImage.src = img.src;
  lightboxImage.alt = img.alt;
  lightboxCaption.textContent = card.querySelector('figcaption')?.textContent || 'A memory with Bubu ♡';
}
function closePhoto() { photoLightbox.classList.remove('show'); photoLightbox.setAttribute('aria-hidden','true'); document.body.classList.remove('lightbox-open'); }
photoCards.forEach((card,index) => {
  card.tabIndex = 0; card.setAttribute('role','button'); card.setAttribute('aria-label','Open photo');
  const open = () => { showPhoto(index); photoLightbox.classList.add('show'); photoLightbox.setAttribute('aria-hidden','false'); document.body.classList.add('lightbox-open'); };
  card.addEventListener('click',open); card.addEventListener('keydown',e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();open();} });
});
document.getElementById('photoLightboxClose').addEventListener('click',closePhoto);
document.getElementById('photoPrev').addEventListener('click',()=>showPhoto(activePhoto-1));
document.getElementById('photoNext').addEventListener('click',()=>showPhoto(activePhoto+1));
photoLightbox.addEventListener('click',e=>{if(e.target===photoLightbox)closePhoto();});
let photoTouchX=0; photoLightbox.addEventListener('touchstart',e=>{photoTouchX=e.changedTouches[0].clientX;},{passive:true}); photoLightbox.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-photoTouchX;if(Math.abs(dx)>55)showPhoto(activePhoto+(dx<0?1:-1));},{passive:true});
document.addEventListener('keydown',e=>{if(!photoLightbox.classList.contains('show'))return;if(e.key==='Escape')closePhoto();if(e.key==='ArrowRight')showPhoto(activePhoto+1);if(e.key==='ArrowLeft')showPhoto(activePhoto-1);});

// ========== WISH BUTTON ==========
document.getElementById('wishBtn').addEventListener('click', () => {
  const feedback = document.getElementById('wishFeedback');
  feedback.textContent = 'Your wish is on its way to the universe, Bubu. ✨';

  for (let i = 0; i < 28; i++) {
    const heart = document.createElement('span');
    heart.textContent = ['♡', '✦', '♥', '✨'][i % 4];
    heart.style.cssText = `
      position:fixed;
      left:${Math.random() * 100}vw;
      top:${50 + Math.random() * 40}vh;
      color:${i % 2 ? '#e8a7b8' : '#d7b77a'};
      font-size:${14 + Math.random() * 22}px;
      z-index:15;
      pointer-events:none;
      transition:transform 2.2s ease, opacity 2.2s ease;
    `;
    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = `translateY(-${140 + Math.random() * 260}px) rotate(${Math.random() * 90 - 45}deg)`;
      heart.style.opacity = '0';
    });
    setTimeout(() => heart.remove(), 2300);
  }
});

// ========== FIVE BIRTHDAY FEATURES ==========
// 1. Our Story is a CSS timeline (content lives in index.html).

// 2. Tap-to-reveal reasons.
document.querySelectorAll('.reason-card').forEach(card => {
  card.addEventListener('click', () => {
    const wasOpen = card.classList.contains('revealed');
    document.querySelectorAll('.reason-card').forEach(item => {
      item.classList.remove('revealed');
      item.querySelector('small').textContent = 'Tap to reveal';
    });
    const output = document.getElementById('reasonReveal');
    if (wasOpen) { output.textContent = 'Every reason is yours, Bubu. ♡'; return; }
    card.classList.add('revealed');
    card.querySelector('small').textContent = card.dataset.reason;
    output.textContent = card.dataset.reason;
  });
});

// 3. Memory book: uses the same ten original gallery photos.
const memoryImages = photoCards.map(card => ({
  src: card.querySelector('img').getAttribute('src'),
  caption: card.querySelector('figcaption')?.textContent.trim() || 'A memory with Bubu ♡'
}));
let memoryIndex = 0;
const memoryImage = document.getElementById('memoryImage');
const memoryCaption = document.getElementById('memoryCaption');
const memoryCount = document.getElementById('memoryCount');
function showMemory(index) {
  memoryIndex = (index + memoryImages.length) % memoryImages.length;
  const item = memoryImages[memoryIndex];
  memoryImage.src = item.src;
  memoryCaption.textContent = item.caption;
  memoryCount.textContent = `${String(memoryIndex + 1).padStart(2,'0')} / ${String(memoryImages.length).padStart(2,'0')}`;
  const page = document.getElementById('memoryPage');
  page.classList.remove('page-turn'); void page.offsetWidth; page.classList.add('page-turn');
}
document.getElementById('memoryPrev').addEventListener('click', () => showMemory(memoryIndex - 1));
document.getElementById('memoryNext').addEventListener('click', () => showMemory(memoryIndex + 1));
let memoryTouchX = 0;
document.getElementById('memoryPage').addEventListener('touchstart', e => { memoryTouchX = e.changedTouches[0].clientX; }, {passive:true});
document.getElementById('memoryPage').addEventListener('touchend', e => { const dx=e.changedTouches[0].clientX-memoryTouchX; if(Math.abs(dx)>40) showMemory(memoryIndex+(dx<0?1:-1)); }, {passive:true});

// 4. Secret gift reveal.
document.getElementById('giftBox').addEventListener('click', event => {
  const box = event.currentTarget;
  if (box.classList.contains('opened')) return;
  box.classList.add('opened');
  window.setTimeout(() => { document.getElementById('giftMessage').hidden = false; }, 420);
});

// 5. Harry's pre-recorded birthday voice note. Add audio/harry-voice.mp3.
(() => {
  const playBtn = document.getElementById('voicePlay');
  const status = document.getElementById('voiceStatus');
  const playback = document.getElementById('voicePlayback');
  const defaultLabel = 'Play Harry’s message ♫';
  playBtn.addEventListener('click', async () => {
    if (!playback.paused) { playback.pause(); return; }
    // Pause music first; voice and background music must never overlap.
    music.pause();
    updateSoundUI(false);
    try {
      await playback.play();
      playBtn.textContent = 'Pause message Ⅱ';
      status.textContent = 'A little message from Harry, just for you. ♡';
    } catch (error) {
      playBtn.textContent = defaultLabel;
      status.textContent = 'Voice note not added yet. Upload your recording as audio/harry-voice.mp3.';
    }
  });
  playback.addEventListener('pause', () => { playBtn.textContent = defaultLabel; });
  playback.addEventListener('ended', () => {
    playBtn.textContent = defaultLabel;
    status.textContent = 'That was my little message for you, Bubu. ♡';
  });
  playback.addEventListener('error', () => {
    playBtn.textContent = defaultLabel;
    status.textContent = 'Add your recorded voice file as audio/harry-voice.mp3 to enable this message.';
  });
})();

// ========== REVEAL ON SCROLL ==========
const observer = new IntersectionObserver(
  entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
