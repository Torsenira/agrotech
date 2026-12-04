// Comportamentos comuns a todas as páginas (usabilidade)

// Botão "voltar ao topo": aparece depois de rolar um pouco a página
const topo = document.createElement('a');
topo.href = '#';
topo.className = 'voltar-topo';
topo.setAttribute('aria-label', 'Voltar ao topo da página');
topo.innerHTML = '<span aria-hidden="true">↑</span>';
topo.hidden = true;
document.body.appendChild(topo);

window.addEventListener('scroll', () => {
  topo.hidden = window.scrollY < 500;
}, { passive: true });

topo.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.querySelector('.pular')?.focus({ preventScroll: true });
});

// Ano atual no rodapé
document.querySelectorAll('[data-ano]').forEach((el) => { el.textContent = new Date().getFullYear(); });
