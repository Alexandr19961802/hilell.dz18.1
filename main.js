  const startBtn = document.querySelector('#start');
  const out = document.querySelector('#out');

  let timerId = null;
  let seconds = 10;

  out.textContent = seconds;

  startBtn.addEventListener('click', () => {
    if (timerId !== null) return;

    timerId = setInterval(() => {
      seconds--;
      out.textContent = seconds;

      if (seconds <= 0) {
        clearInterval(timerId);
        timerId = null;
      }
    }, 1000);
  });