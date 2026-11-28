/* Problem Vault: list (#), problem (#7) and solution (#7/solution) views. */
(function () {
  'use strict';
  const all = window.PROBLEMS || [], view = document.getElementById('view');
  const LEVEL = ['', 'Easy', 'Medium', 'Hard'];
  let solved = new Set();
  try { solved = new Set(JSON.parse(localStorage.getItem('vault-solved') || '[]')); } catch (e) { /* private mode */ }
  const save = () => { try { localStorage.setItem('vault-solved', JSON.stringify([...solved])); } catch (e) { /* ignore */ } };
  const state = { q: '', topic: 'All', level: 0, hide: false };
  const math = () => window.renderMathInElement && renderMathInElement(view, { delimiters: [{ left: '$', right: '$', display: false }], throwOnError: false });
  const badge = (p) => `<span class="tag">${p.topic}</span><span class="tag l${p.level}">${LEVEL[p.level]}</span>`;
  const progress = () => { document.getElementById('progress').textContent = `${all.filter((p) => solved.has(p.title)).length} / ${all.length} solved`; };

  function rows() {
    const q = state.q.toLowerCase();
    const shown = all.filter((p) => (state.topic === 'All' || p.topic === state.topic) && (!state.level || p.level === state.level)
      && (!state.hide || !solved.has(p.title)) && (p.title + ' ' + p.topic + ' ' + p.id).toLowerCase().includes(q));
    document.getElementById('rows').innerHTML = shown.map((p) => `
      <li><a href="#${p.id}" class="${solved.has(p.title) ? 'done' : ''}">
        <span class="num">${String(p.id).padStart(3, '0')}</span>
        <span class="name">${p.title}<small>${p.options ? 'Multiple choice' : 'Proof'}</small></span>
        <span class="tags">${badge(p)}</span><span class="tick" aria-label="${solved.has(p.title) ? 'solved' : 'unsolved'}">${solved.has(p.title) ? '✓' : ''}</span></a></li>`).join('')
      || '<li class="empty">No problems match.</li>';
  }

  function list() {
    const topics = ['All', ...new Set(all.map((p) => p.topic))];
    view.innerHTML = `<header class="hero"><p class="kicker">Think first, then look</p><h1>Problem Vault</h1>
      <p>${all.length} short problems in linear algebra and its uses. Open one, work it out, then reveal the solution.</p></header>
      <div class="filters">
        <input id="q" type="search" placeholder="Search problems" aria-label="Search problems" value="${state.q.replace(/"/g, '&quot;')}">
        <select id="lv" aria-label="Difficulty"><option value="0">Any difficulty</option><option value="1">Easy</option><option value="2">Medium</option><option value="3">Hard</option></select>
        <button id="rand" type="button">Random problem</button>
        <label><input id="hide" type="checkbox" ${state.hide ? 'checked' : ''}> Hide solved</label>
      </div>
      <div class="chips">${topics.map((t) => `<button type="button" data-t="${t}" aria-pressed="${t === state.topic}">${t}</button>`).join('')}</div>
      <ol id="rows" class="rows"></ol>`;
    const $ = (id) => document.getElementById(id);
    $('lv').value = state.level;
    $('q').oninput = (e) => { state.q = e.target.value; rows(); };
    $('lv').onchange = (e) => { state.level = +e.target.value; rows(); };
    $('hide').onchange = (e) => { state.hide = e.target.checked; rows(); };
    $('rand').onclick = () => { const left = all.filter((p) => !solved.has(p.title)); const pool = left.length ? left : all; location.hash = pool[Math.floor(Math.random() * pool.length)].id; };
    view.querySelectorAll('.chips button').forEach((b) => { b.onclick = () => { state.topic = b.dataset.t; list(); }; });
    rows();
  }

  function problem(p, showSolution) {
    const letters = 'ABCD';
    view.innerHTML = `<article class="card">
      <div class="meta"><span class="num">Problem ${p.id}</span>${badge(p)}</div>
      <h1>${p.title}</h1><div class="q">${p.q}</div>
      ${p.options ? `<div class="options">${p.options.map((o, i) => `<button type="button" data-i="${i}" class="${showSolution && i === p.answer ? 'right' : ''}"><b>${letters[i]}</b><span>${o}</span></button>`).join('')}</div><p id="verdict" role="status"></p>` : ''}
      <div class="actions">
        <a class="primary" href="#${p.id}${showSolution ? '' : '/solution'}">${showSolution ? 'Hide solution' : 'Show solution'}</a>
        <button id="mark" type="button">${solved.has(p.title) ? '✓ Solved (undo)' : 'Mark as solved'}</button>
      </div>
      ${showSolution ? `<section class="solution"><h2>Solution</h2>${p.options ? `<p class="ans">Answer: <strong>${letters[p.answer]}</strong></p>` : ''}${p.sol}</section>` : ''}
      <div class="pager">${p.id > 1 ? `<a href="#${p.id - 1}">← Problem ${p.id - 1}</a>` : '<span></span>'}<a href="#">All problems</a>${p.id < all.length ? `<a href="#${p.id + 1}">Problem ${p.id + 1} →</a>` : '<span></span>'}</div>
    </article>`;
    const mark = document.getElementById('mark');
    const setMark = (on) => { solved[on ? 'add' : 'delete'](p.title); save(); progress(); mark.textContent = on ? '✓ Solved (undo)' : 'Mark as solved'; };
    mark.onclick = () => setMark(!solved.has(p.title));
    view.querySelectorAll('.options button').forEach((b) => {
      b.onclick = () => {
        const ok = +b.dataset.i === p.answer;
        b.classList.add(ok ? 'right' : 'wrong');
        document.getElementById('verdict').textContent = ok ? 'Correct.' : 'Not quite. Try again, or open the solution.';
        if (ok) setMark(true);
      };
    });
  }

  function route() {
    const [id, sub] = location.hash.slice(1).split('/');
    const p = all[+id - 1];
    document.getElementById('back').outerHTML = p ? '<a id="back" href="#">← All problems</a>' : '<a id="back" href="../../index.html#blog">← Portfolio blog</a>';
    if (p) problem(p, sub === 'solution'); else list();
    document.title = (p ? `${p.title} · ` : '') + 'Problem Vault · Diganta Bhattacharya';
    progress(); math();
    if (sub !== 'solution') window.scrollTo(0, 0);
  }
  // list rows contain no maths, so filtering needs no re-render of KaTeX
  window.addEventListener('hashchange', route);
  route();
})();
