(function () {
  const modId = document.body.dataset.module || 'vv1';
  const nextModuleMsg = document.body.dataset.nextMsg || 'Excelente domínio deste módulo.';
  const slides = Array.from(document.querySelectorAll('.slide'));
  const pills = Array.from(document.querySelectorAll('.pill-btn'));
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const counter = document.getElementById('slideCounter');
  const progressFill = document.getElementById('progressFill');
  let current = 0;

  try {
    const saved = parseInt(localStorage.getItem(modId + '_slide'), 10);
    if (!isNaN(saved) && saved >= 0 && saved < slides.length) current = saved;
  } catch (e) { /* storage indisponível */ }

  function updateView() {
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    pills.forEach((p, i) => p.classList.toggle('active', i === current));
    counter.textContent = 'Slide ' + (current + 1) + ' / ' + slides.length;
    progressFill.style.transform = 'scaleX(' + ((current + 1) / slides.length).toFixed(4) + ')';
    try { localStorage.setItem(modId + '_slide', String(current)); } catch (e) { /* ignore */ }
    btnPrev.disabled = current === 0;
    btnNext.disabled = current === slides.length - 1;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.goToSlide = function (index) {
    if (index < 0 || index >= slides.length) return;
    current = index;
    updateView();
  };

  btnPrev.addEventListener('click', () => goToSlide(current - 1));
  btnNext.addEventListener('click', () => goToSlide(current + 1));
  pills.forEach((pill) => {
    pill.addEventListener('click', () => goToSlide(Number(pill.dataset.slide)));
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight') goToSlide(current + 1);
    if (e.key === 'ArrowLeft') goToSlide(current - 1);
  });

  /* Quizzes individuais por slide */
  const quizBoxes = Array.from(document.querySelectorAll('.quiz-box'));
  const progressEl = document.getElementById('quizProgress');

  function readStore() {
    try { return JSON.parse(localStorage.getItem(modId + '_quiz') || '{}'); } catch (e) { return {}; }
  }
  function writeStore(obj) {
    try { localStorage.setItem(modId + '_quiz', JSON.stringify(obj)); } catch (e) { /* ignore */ }
  }
  function refreshProgress() {
    if (!progressEl) return;
    const n = quizBoxes.filter((b) => b.classList.contains('answered')).length;
    progressEl.textContent = 'Exercícios ' + n + '/' + quizBoxes.length;
  }

  quizBoxes.forEach((box) => {
    const id = box.dataset.quiz;
    const buttons = Array.from(box.querySelectorAll('.option-btn'));
    const fb = box.querySelector('.feedback');
    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('correct', 'wrong'));
        const isOk = btn.dataset.correct === 'true';
        btn.classList.add(isOk ? 'correct' : 'wrong');
        if (!isOk) {
          const rightBtn = buttons.find((b) => b.dataset.correct === 'true');
          if (rightBtn) rightBtn.classList.add('correct');
        }
        fb.className = 'feedback show ' + (isOk ? 'ok' : 'err');
        fb.textContent = isOk ? fb.dataset.ok : fb.dataset.err;
        box.classList.add('answered');
        const s = readStore();
        s[id] = idx;
        writeStore(s);
        refreshProgress();
      });
    });
  });

  const stored = readStore();
  quizBoxes.forEach((box) => {
    const i = stored[box.dataset.quiz];
    const btns = box.querySelectorAll('.option-btn');
    if (typeof i === 'number' && btns[i]) btns[i].click();
  });
  refreshProgress();

  /* Simulado final (múltipla escolha + associação opcional) */
  const simAnswers = {};
  document.querySelectorAll('.sim-q[data-ans]').forEach((qEl) => {
    const key = qEl.dataset.sim;
    const buttons = Array.from(qEl.querySelectorAll('.option-btn'));
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('selected', 'correct', 'wrong'));
        btn.classList.add('selected');
        simAnswers[key] = btn.dataset.val;
      });
    });
  });

  const btnGrade = document.getElementById('btnGradeSim');
  const btnResetSim = document.getElementById('btnResetSim');
  if (btnGrade) {
    btnGrade.addEventListener('click', () => {
      let total = 0;
      const mcQuestions = Array.from(document.querySelectorAll('.sim-q[data-ans]'));
      mcQuestions.forEach((qEl) => {
        const key = qEl.dataset.sim;
        const expected = qEl.dataset.ans;
        const chosen = simAnswers[key];
        const fb = qEl.querySelector('.feedback');
        const expText = qEl.dataset.exp || '';
        const buttons = Array.from(qEl.querySelectorAll('.option-btn'));
        buttons.forEach((b) => {
          b.classList.remove('selected', 'correct', 'wrong');
          if (b.dataset.val === expected) b.classList.add('correct');
          else if (b.dataset.val === chosen && chosen !== expected) b.classList.add('wrong');
        });
        const ok = chosen === expected;
        if (ok) total += 2;
        fb.className = 'feedback show ' + (ok ? 'ok' : 'err');
        fb.textContent = (ok ? 'Correto (+2,0). ' : 'Incorreto (0,0). ') + expText;
      });

      const assocQ = document.querySelector('.sim-q[data-assoc="true"]');
      if (assocQ) {
        const rows = Array.from(assocQ.querySelectorAll('.assoc-select'));
        let acertos = 0;
        let erros = 0;
        rows.forEach((sel) => {
          const exp = sel.dataset.expected;
          const val = sel.value;
          if (exp !== 'blank') {
            if (val === exp) acertos++;
            else if (val !== 'blank') erros++;
          } else if (val !== 'blank') {
            erros++;
          }
        });
        const qScore = Math.max(0, acertos - erros);
        total += qScore;
        const fb = assocQ.querySelector('.feedback');
        fb.className = 'feedback show ' + (qScore === 2 ? 'ok' : 'err');
        fb.textContent = 'Pontuação: ' + qScore.toFixed(1) + ' / 2,0 (Acertos: ' + acertos + ', Erros descontados: ' + erros + '). ' + (assocQ.dataset.exp || '');
      }

      const banner = document.getElementById('scoreBanner');
      if (banner) {
        banner.className = 'score-banner show';
        banner.innerHTML = '<strong>Nota Final: ' + total.toFixed(1) + ' / 10,0</strong> — ' +
          (total >= 8 ? nextModuleMsg : 'Revise os slides das questões erradas acima e refaça o simulado até bater 10,0.');
      }
    });
  }

  if (btnResetSim) {
    btnResetSim.addEventListener('click', () => {
      Object.keys(simAnswers).forEach((k) => delete simAnswers[k]);
      document.querySelectorAll('.sim-q .option-btn').forEach((b) => b.classList.remove('selected', 'correct', 'wrong'));
      document.querySelectorAll('.sim-q .feedback').forEach((f) => { f.className = 'feedback'; f.textContent = ''; });
      document.querySelectorAll('.assoc-select').forEach((s) => { s.value = 'blank'; });
      const banner = document.getElementById('scoreBanner');
      if (banner) { banner.className = 'score-banner'; banner.textContent = ''; }
    });
  }

  /* Índice interno por slide + scroll-spy */
  const tocMap = [
    ['.grid-2, .grid-3, .table-wrap', 'Conceitos'],
    ['.diagram-card', 'Diagrama'],
    ['.example-box', 'Exemplo prático'],
    ['.tip-box', 'Dica de prova'],
    ['.quiz-box', 'Exercício'],
    ['.sim-q', 'Questões']
  ];
  slides.forEach((slide, idx) => {
    if (idx === 0) return;
    const lead = slide.querySelector('.slide-lead');
    if (!lead) return;
    const items = [];
    tocMap.forEach(([sel, label]) => {
      const el = slide.querySelector(sel);
      if (el) { el.setAttribute('data-toc', label); items.push({ el, label }); }
    });
    if (items.length < 2) return;
    const nav = document.createElement('nav');
    nav.className = 'slide-toc';
    nav.setAttribute('aria-label', 'Seções do slide');
    items.forEach(({ el, label }) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'toc-btn';
      b.textContent = label;
      b.addEventListener('click', () => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      nav.appendChild(b);
      el._tocBtn = b;
    });
    lead.after(nav);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting && en.target._tocBtn) {
            nav.querySelectorAll('.toc-btn').forEach((x) => x.classList.remove('active'));
            en.target._tocBtn.classList.add('active');
          }
        });
      }, { rootMargin: '-30% 0px -60% 0px' });
      items.forEach(({ el }) => io.observe(el));
    }
  });

  const btnResetAll = document.getElementById('btnResetAll');
  if (btnResetAll) {
    btnResetAll.addEventListener('click', () => {
      if (!window.confirm('Apagar respostas salvas deste módulo e voltar ao slide 1?')) return;
      try { localStorage.removeItem(modId + '_quiz'); localStorage.removeItem(modId + '_slide'); } catch (e) { /* ignore */ }
      quizBoxes.forEach((box) => {
        box.classList.remove('answered');
        box.querySelectorAll('.option-btn').forEach((b) => b.classList.remove('correct', 'wrong'));
        const fb = box.querySelector('.feedback');
        fb.className = 'feedback';
        fb.textContent = '';
      });
      refreshProgress();
      if (btnResetSim) btnResetSim.click();
      goToSlide(0);
    });
  }

  function syncHeaderHeight() {
    const topbar = document.querySelector('.topbar');
    if (topbar) document.documentElement.style.setProperty('--hdr', topbar.offsetHeight + 'px');
  }
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);
  window.addEventListener('orientationchange', syncHeaderHeight);

  updateView();
})();
