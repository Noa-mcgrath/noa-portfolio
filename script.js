const enterButton = document.querySelector('#enter-button');
const entrance = document.querySelector('#entrance');
const main = document.querySelector('#main');
const site = document.querySelector('#site');

site.inert = true;

enterButton.addEventListener('click', () => {
  site.inert = false;
  document.body.classList.add('entered');
  entrance.setAttribute('aria-hidden', 'true');
  enterButton.disabled = true;
  main.setAttribute('tabindex', '-1');
  main.focus({ preventScroll: true });
});
