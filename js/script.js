const hamburgerBtn = document.getElementById('hamburger-btn');
    const Menu = document.getElementById('Menu');

    hamburgerBtn.addEventListener('click', () => {
      Menu.classList.toggle('active');
    });

const buttons = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {

    buttons.forEach((b) => b.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));

    btn.classList.add('active');

    const target = document.querySelector('#' + btn.dataset.tab);
    target.classList.add('active');
  });
});

const last = document.querySelector('p');
 last.addEventListener('click', () => {
  last.classList.remove('animate__fadeInDown');
  last.classList.add('animate__headShake');
 });