(() => {
  const section = document.getElementById('birthdayCake');
  const candles = Array.from(document.querySelectorAll('#candles .candle'));
  const button = document.getElementById('cakeWishBtn');
  const instruction = document.getElementById('cakeInstruction');
  const success = document.getElementById('cakeSuccess');
  if (!section || candles.length !== 8 || !button) return;

  let litCount = 0;
  let pressStarted = 0;
  let completed = false;

  // Light all eight candles one at a time.
  const lightTimer = window.setInterval(() => {
    if (litCount >= candles.length) {
      window.clearInterval(lightTimer);
      button.disabled = false;
      instruction.textContent = 'All eight candles are glowing. Make your wish, Bubu!';
      return;
    }
    candles[litCount].classList.add('lit');
    litCount += 1;
  }, 550);

  function startHold() {
    if (button.disabled || completed) return;
    pressStarted = Date.now();
    button.classList.remove('holding');
    // Restart the progress animation on every new press.
    void button.offsetWidth;
    button.classList.add('holding');
    instruction.textContent = 'Keep holding… make your biggest wish ✨';
  }

  function endHold() {
    if (!pressStarted || completed) return;
    const heldFor = Date.now() - pressStarted;
    pressStarted = 0;
    button.classList.remove('holding');
    button.querySelector('.hold-progress').style.width = '0';
    if (heldFor < 1600) {
      instruction.textContent = 'Hold a little longer to blow out the candles ♡';
      return;
    }
    completed = true;
    candles.forEach((candle, index) => {
      window.setTimeout(() => {
        candle.classList.remove('lit');
        candle.classList.add('blown');
      }, index * 85);
    });
    button.disabled = true;
    button.querySelector('.hold-label').textContent = 'Wish made ♡';
    instruction.textContent = 'A little wish is on its way to the universe…';
    window.setTimeout(() => {
      success.hidden = false;
      instruction.textContent = 'May every beautiful thing find its way to you.';
      launchConfetti();
    }, 950);
  }

  button.addEventListener('pointerdown', event => {
    if (event.button !== undefined && event.button !== 0) return;
    event.preventDefault();
    startHold();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(type => {
    button.addEventListener(type, endHold);
  });
  button.addEventListener('contextmenu', event => event.preventDefault());

  function launchConfetti() {
    const colors = ['#e8a7b8', '#d7b77a', '#f6e5d8', '#c77b98', '#fff0a8'];
    for (let i = 0; i < 100; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'cake-confetti';
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = colors[i % colors.length];
      piece.style.borderRadius = i % 3 === 0 ? '50%' : '2px';
      piece.style.setProperty('--fall', `${2.2 + Math.random() * 2.2}s`);
      piece.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
      piece.style.animationDelay = `${Math.random() * .45}s`;
      document.body.appendChild(piece);
      window.setTimeout(() => piece.remove(), 5200);
    }
  }
})();
