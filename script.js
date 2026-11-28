document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  // Mobil menü nyitása/zárása
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });

    // Menü bezárása, ha rákattintasz egy linkre mobilon
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
      });
    });
  }

  // Csatlakozási űrlap kezelése
  const joinForm = document.getElementById('joinForm');
  const joinEmail = document.getElementById('joinEmail');
  const formFeedback = document.getElementById('formFeedback');

  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = joinEmail.value.trim();
      if (!email) return;

      formFeedback.textContent = `Köszönjük! A(z) ${email} címet felvettük a következő ültetési szezon értesítőlistájára.`;
      joinForm.reset();
    });
  }
});
