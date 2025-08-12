function showSection(id) {
  document.querySelectorAll('main > section').forEach(s => {
    if (s.id === id) s.classList.add('active');
    else s.classList.remove('active');
  });
}