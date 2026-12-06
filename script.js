document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('current-year');
  if (year) year.textContent = String(new Date().getFullYear());

  const status = document.getElementById('interaction-status');
  document.querySelectorAll('.project-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      if (!panel) return;
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
      button.firstChild.textContent = isExpanded ? 'View project notes ' : 'Hide project notes ';
      if (status) status.textContent = isExpanded ? 'Project notes collapsed.' : 'Project notes expanded.';
    });
  });
});
