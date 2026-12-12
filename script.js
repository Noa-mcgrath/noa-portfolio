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

document.querySelectorAll('.big-three .sign-toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const open = toggle.closest('.sign').classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
});

const startProject = document.querySelector('#start-project');
const contactDialog = document.querySelector('#contact-dialog');

startProject.addEventListener('click', () => contactDialog.showModal());
document.querySelector('#dialog-close').addEventListener('click', () => contactDialog.close());
contactDialog.addEventListener('click', (event) => {
  // Close when the backdrop (the dialog element itself) is clicked
  if (event.target === contactDialog) contactDialog.close();
});
