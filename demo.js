/* Feedback transparente para o protótipo estático: não envia nem guarda dados. */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let status = form.querySelector('[data-demo-status]');
      if (!status) {
        status = document.createElement('p');
        status.dataset.demoStatus = '';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        status.style.cssText = 'margin:12px 0;color:#7c2d12;font-weight:600';
        form.append(status);
      }
      status.textContent = 'Protótipo visual: esta ação ainda não está ligada a um servidor. Nenhum dado foi enviado ou guardado.';
    });
  });
});
