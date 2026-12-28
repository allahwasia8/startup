document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  if (!form.hasAttribute('data-netlify')) return;

  const button = form.querySelector('button[type="submit"]');
  if (!(button instanceof HTMLButtonElement) || button.disabled) return;

  button.disabled = true;
  button.setAttribute('aria-busy', 'true');
  button.textContent = button.dataset.sendingLabel || 'Sending…';
});
