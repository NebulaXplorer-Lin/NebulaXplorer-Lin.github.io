const copy = document.querySelector('#copy');
const statusText = document.querySelector('[role="status"]');
const email = document.querySelector('#email');
let timer;
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      statusText.textContent = 'Copied!';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusText.textContent = 'Email selected';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { statusText.textContent = ''; }, 2200);
  });
}

const links = document.querySelectorAll('nav a[href^="#"]');
function highlightSection() {
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const selected = Array.from(links).find(link => link.hash === location.hash);
  const active = bottom && window.scrollY > 0 ?
    (selected && document.querySelector(selected.hash).getBoundingClientRect().top >= 80 ? selected : links[links.length - 1]) :
    Array.from(links).reverse().find(link => document.querySelector(link.hash).getBoundingClientRect().top <= 140) || links[0];
  links.forEach(link => {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, {passive: true});
window.addEventListener('resize', highlightSection);
window.addEventListener('hashchange', highlightSection);
highlightSection();
