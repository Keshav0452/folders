const envelope = document.getElementById('envelope');
const content = document.getElementById('content');
const song = document.getElementById('song');
const blocks = document.querySelectorAll('.block');
const finalMessage = document.getElementById('finalMessage');

envelope.addEventListener('click', () => {
  envelope.classList.add('open');

  setTimeout(() => {
    envelope.style.display = 'none';
    content.style.display = 'block';
    song.play();

    // Balloons
    for (let i = 0; i < 20; i++) {
      let balloon = document.createElement('div');
      balloon.className = 'balloon';
      balloon.style.left = Math.random() * window.innerWidth + 'px';
      balloon.style.background = `radial-gradient(circle at 30% 30%, #fff, transparent), hsl(${Math.random()*360},70%,60%)`;
      balloon.style.animationDuration = (Math.random()*3 + 5)+'s';
      document.body.appendChild(balloon);
      setTimeout(() => balloon.remove(), 9000);
    }

    // Confetti
    for (let i = 0; i < 25; i++) {
      let confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * window.innerWidth + 'px';
      confetti.style.background = `hsl(${Math.random()*360},100%,50%)`;
      confetti.style.animationDuration = (Math.random()*2 + 3)+'s';
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 5000);
    }

    // Show images + wishes
    blocks.forEach((block, index) => {
      setTimeout(() => block.classList.add('show'), index * 1500);
    });

    // Final message
    setTimeout(() => finalMessage.classList.add('show'), blocks.length * 1500 + 1000);
  }, 1000);
});
