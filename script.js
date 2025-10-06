const text = "shenaa tau ga? di antara jutaan bintang di langit, aku memilih satu saja, memilihmu. Mau jadi milikku?";
const messageEl = document.getElementById('message');
let idx = 0;

function typeText() {
  if (idx < text.length) {
    messageEl.innerHTML += text[idx];
    idx++;
    setTimeout(typeText, 50);
  }
}
typeText();

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const music = document.getElementById('bgMusic');
const card = document.getElementById('card');

// NO BUTTON menghindar
noBtn.addEventListener('mouseenter', () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);
  noBtn.style.position = 'fixed';
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
});

// YES BUTTON
yesBtn.addEventListener('click', () => {
  launchConfetti();
  launchBalloons();
  playMusic();
  setTimeout(showCard, 3500); // kartu muncul setelah balon naik
});

function playMusic() {
  const playPromise = music.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      document.body.addEventListener('click', () => music.play(), { once: true });
    });
  }
}

// confetti dari bawah
function launchConfetti() {
  const confettiEl = document.getElementById('confetti');
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.bottom = '0';
    const colors = ['#ff7b9c', '#ffd36b', '#9be3c1', '#a7b7ff', '#ffd1e6'];
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    confettiEl.appendChild(piece);

    const duration = 2500 + Math.random() * 1500;
    piece.animate([
      { transform: `translateY(0)`, opacity: 1 },
      { transform: `translateY(-120vh)`, opacity: 0.9 }
    ], { duration: duration, easing: 'cubic-bezier(.2,.6,.2,1)' });
    setTimeout(() => piece.remove(), duration + 100);
  }
}

// balloons dari bawah ke atas
function launchBalloons() {
  const balloonsEl = document.getElementById('balloons');
  const colors = ['#ff8fb0','#ffd36b','#a7b7ff','#9be3c1','#ffb6c1'];
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('div');
    b.className = 'balloon';
    const color = colors[Math.floor(Math.random() * colors.length)];
    b.style.background = `radial-gradient(circle at 30% 30%, #fff 0%, ${color} 40%, ${color} 100%)`;
    b.style.left = Math.random() * 100 + 'vw';
    b.style.bottom = '-80px';
    const size = 40 + Math.random() * 20;
    b.style.width = size + 'px';
    b.style.height = size * 1.3 + 'px';
    balloonsEl.appendChild(b);

    const dur = 5000 + Math.random() * 2000;
    b.animate([
      { transform: 'translateY(0)', opacity: 1 },
      { transform: `translateY(-120vh) scale(1.2)`, opacity: 0 }
    ], { duration: dur, easing: 'ease-out' });

    setTimeout(() => b.remove(), dur);
  }
}

// tampilkan kartu
function showCard() {
  card.classList.add('show');
}
