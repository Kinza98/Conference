window.addEventListener('load', function () {
  const targetEvent = new Date('2025-12-31T23:59:59').getTime();
  function updateCountdown() {
    const currentTime = new Date().getTime();
    const diff = targetEvent - currentTime;

    if (diff > 0) {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      document.getElementById('days').innerText = days
        .toString()
        .padStart(2, '0');
      document.getElementById('hours').innerText = hours
        .toString()
        .padStart(2, '0');
      document.getElementById('minutes').innerText = minutes
        .toString()
        .padStart(2, '0');
      document.getElementById('seconds').innerText = seconds
        .toString()
        .padStart(2, '0');
    }
  }

  const timer = setInterval(updateCountdown, 1000);

  // document.documentElement
  //   .getAttribute('data-theme')
  //   .toggle(
  //     'dark',
  //     localStorage.theme === 'dark' ||
  //       (!('theme' in localStorage) &&
  //         window.matchMedia('(prefers-color-scheme: dark)').matches),
  //   );

  if (localStorage.getItem('theme') == 'dark') {
    document.getElementById('themeToggle').checked = true;
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.getElementById('themeToggle').checked = false;
    document.documentElement.setAttribute('data-theme', 'light');
  }

  this.document
    .getElementById('themeToggle')
    .addEventListener('change', function (evt) {
      if (evt.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      } else if (!evt.target.checked) document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    });
});
