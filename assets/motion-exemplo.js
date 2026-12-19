// A interação usa apenas as três opções abaixo. Nada é armazenado ou enviado.
(() => {
  const panel = document.getElementById('experimente');
  if (!panel) return;
  const get = key => document.getElementById('lab12-' + key);
  const hour = get('hour'), play = get('view'), result = get('result');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let id = 0, elapsed = 0, last = 0, playing = false, step = -1;
  const span = 12000;
  function paint() {
    const i = Math.min(2, Math.floor(elapsed / 4000));
    if (step !== i) {
      step = i;
      get('index').textContent = '0' + (i+1) + ' / 03';
      get('title').textContent = ['Dois pedidos.\nUma hora só.','Mude só\no horário.','Cada um\nno seu horário.'][i];
      get('cta').textContent = ['Qual é o conflito?','Trufas às 15h.','Confira sua retirada.'][i];
    }
    const p = Math.min(1, Math.max(0, (elapsed - 4450) / 650));
    const frame = get('time');
    const next = elapsed >= 4775;
    if (frame.textContent !== (next ? hour.value : '15h')) {
      frame.textContent = next ? hour.value : '15h';
      get('target').classList.toggle('ajuste', next);
    }
    if (!reduce.matches) {
      const q = playing ? Math.sin(Math.PI * p) : 0;
      frame.style.transform = 'translateY(' + ((next ? 11 : -11) * q) + 'px)';
      frame.style.opacity = String(1-q);
      get('fill').style.transform = 'scaleX(' + elapsed / span + ')';
    } else {
      frame.style.transform = ''; frame.style.opacity = '';
      get('fill').style.transform = 'scaleX(' + ((i+1)/3) + ')';
    }
  }
  function halt() {
    cancelAnimationFrame(id); playing = false;
    paint();
    play.textContent = elapsed >= span ? 'Rever animação' : elapsed > 0 ? 'Continuar' : 'Ver animação';
  }
  function movie(stamp) {
    if (!playing) return;
    elapsed = Math.min(span, elapsed + Math.max(0, stamp-last)); last = stamp;
    paint();
    if (elapsed < span) { id = requestAnimationFrame(movie); return; }
    halt();
    result.textContent = 'Trufas às 15h. Torta às ' + hour.value + '. Copie o prompt abaixo.';
  }
  function reset() {
    elapsed = 0; halt();
    result.textContent = 'O prompt abaixo já usa o horário das ' + hour.value + '.';
    get('prompt').textContent = [
      'Crie um vídeo vertical de 12 segundos em 1080 × 1920, a 30 quadros por segundo, sem áudio. Use tipografia clara em fundo escuro e destaque em coral. Mantenha a câmera fixa e o texto dentro das margens.',
      '0 a 4 s. Mostre uma agenda de retiradas com as trufas e a torta marcadas para as 15h. Pergunte “Qual é o conflito?”.',
      '4 a 8 s. Mantenha as trufas às 15h. Aos 4,45 s, desloque para cima o horário da torta e faça entrar ' + hour.value + ' de baixo. Complete a troca em 0,65 s. Destaque a segunda linha.',
      '8 a 12 s. Mantenha a agenda parada. Termine com “Confira sua retirada”. Antes de exportar, verifique os dois horários no último quadro. Entregue um MP4 se o ambiente permitir. Caso contrário, forneça o código e o modo de exportar.'
    ].join('\n\n');
  }
  function reveal() {
    if (location.hash === '#experimente') panel.open = true;
  }
  play.addEventListener('click', () => {
    if (playing) { halt(); return; }
    if (elapsed >= span) elapsed = 0;
    playing = true; play.textContent = 'Pausar'; result.textContent = 'Acompanhe a segunda linha da agenda.';
    last = performance.now(); paint(); id = requestAnimationFrame(movie);
  });
  hour.addEventListener('change', reset);
  panel.addEventListener('toggle', () => { if (!panel.open) halt(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) halt(); });
  window.addEventListener('hashchange', reveal);
  const link = document.querySelector('a[href="#experimente"]');
  if (link) link.addEventListener('click', () => { panel.open = true; });
  reset(); get('controls').hidden = false; reveal();
})();
