const themeButton = document.getElementById('theme-button');
let theme = document.documentElement.getAttribute('data-theme');
const themeIcon = themeButton.querySelector('.icon');
if (theme === 'light') {
  themeIcon.classList.add('icon-sun');
} else {
  themeIcon.classList.add('icon-moon');
}
themeButton.addEventListener('click', () => {
  if (theme === 'light') {
    theme = 'dark';
    themeIcon.classList.replace('icon-sun', 'icon-moon');
  } else {
    theme = 'light';
    themeIcon.classList.replace('icon-moon', 'icon-sun');
  }
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
});

function copyToClipboard(text, button) {
  const buttonIcon = button.querySelector('.icon');
  navigator.clipboard.writeText(text)
    .then(() => {
      buttonIcon.classList.replace('icon-copy', 'icon-check');
      button.disabled = true;
      setTimeout(() => {
        buttonIcon.classList.replace('icon-check', 'icon-copy');
        button.disabled = false;
      }, 2000);
    })
    .catch((error) => console.error(error));
}

document.querySelectorAll('.code').forEach((el) => {
  const text = el.querySelector('pre').textContent;
  const button = el.querySelector('button');
  button.title = 'Copy to clipboard';
  button.addEventListener('click', () => {
    copyToClipboard(text, button);
  });
});
