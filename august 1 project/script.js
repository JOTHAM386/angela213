document.getElementById('ribbonKnot').addEventListener('click', () => {
  // Move boxes
  document.getElementById('box1').classList.add('exit-top-left');
  document.getElementById('box2').classList.add('exit-top-right');
  document.getElementById('box3').classList.add('exit-bottom-left');
  document.getElementById('box4').classList.add('exit-bottom-right');

  // Move ribbons
  document.getElementById('ribbonLeft').classList.add('exit-left');
  document.getElementById('ribbonRight').classList.add('exit-right');
  document.getElementById('ribbonTop').classList.add('exit-top');
  document.getElementById('ribbonBottom').classList.add('exit-bottom');

  // Fade knot
  document.getElementById('ribbonKnot').style.opacity = '0';

  // Show content and background box after delay
  setTimeout(() => {
    document.querySelector('.content').style.pointerEvents = 'auto';
    document.querySelector('.content').style.opacity = '1';
    document.querySelector('.text-box').style.opacity = '1';
  }, 1000);
});

function generateHearts() {
  const heartContainer = document.getElementById('heartContainer');

  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');

    // Random position
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-30px';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's'; // 3-6s

    heartContainer.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
      heart.remove();
    }, 6000);
  }, 300);
}


  generateHearts(); // <-- Moved inside
window.onload = function () {
  let clicked = {
    image1: false,
    image2: false,
    image3: false,
  };

  const messageDisplay = document.getElementById('themessage');
  const audio = document.getElementById('celebrationSong');

  function checkAndPlaySong() {
    if (clicked.image1 && clicked.image2 && clicked.image3) {
      audio.currentTime = 0;
      audio.play();
    }
  }

  function appendMessage(word, imageId) {
    if (!clicked[imageId]) {
      clicked[imageId] = true;
      messageDisplay.textContent += (messageDisplay.textContent ? ' ' : '') + word;
      checkAndPlaySong();
    }
  }

  document.getElementById('image1').addEventListener('click', () => appendMessage('Happy', 'image1'));
  document.getElementById('image2').addEventListener('click', () => appendMessage('National', 'image2'));
  document.getElementById('image3').addEventListener('click', () => appendMessage('Girlfriend Day!', 'image3'));

  document.getElementById('resetBtn').addEventListener('click', () => {
    clicked = {
      image1: false,
      image2: false,
      image3: false,
    };
    messageDisplay.textContent = '';
    audio.pause();
    audio.currentTime = 0;
  });
};

