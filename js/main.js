'use strict';

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const sections = all('main > section');
let language = 'tr';
let t = translations.tr;
let category = 0;
let historyLog = ['whoami'];
let opener;
let toastTimer;

// Aynı çizgi kalınlığını kullanan küçük SVG simgeleri.
const paths = {
  pin: 'M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10M15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
  down: 'M12 4V20M5 13l7 7 7-7',
  mail: 'M2 5h20v14H2zM2 6l10 8 10-8',
  shell: 'M4 5l7 7-7 7m9-1h8',
  enter: 'M21 5v10H4m5-5-5 5 5 5',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M5 19 19 5',
  sun: 'M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  moon: 'M21 14A9.2 9.2 0 1 1 10 3a8 8 0 0 0 11 11Z',
  pulse: 'M1 12h5l4-9 4 18 4-9h5',
  web: 'M2 4h20v16H2zM2 9h20M6 6.5h.1M9 6.5h.1M8 9v11',
  file: 'M5 2h9l5 5v15H5zM14 2v6h5M8 14l3 3 5-6',
  key: 'M10 15A7 7 0 1 1 15 10L4 21H2v-5l3-1v-3h3zM17 7h.1',
  cpu: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  group: 'M2 21v-2a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v2M13 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0M17 4q6 3 0 7m0 3q5 1 5 7',
  copy: 'M9 9h12v12H9zM5 15H3V3h12v2',
  shield: 'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5zM8.5 12l2.5 2.5 4.5-5',
  log: 'M4 3h16v18H4zM8 8h8M8 12h8M8 16h4',
  lab: 'M9 2h6M10 2v6l-6 11a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-11V2M7.5 15h9'
};

function icon(key) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
}

function label(selector, value) {
  $(selector).setAttribute('aria-label', value);
}

// Her eğriyi farklı kontrol noktalarından geçirerek bir sinyal yüzeyi çiz.
function drawWave() {
  for (let i = 0; i < 46; i++) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const y = i * 3;
    path.setAttribute('d', `M-10 ${180-y}
      C230 ${20+y*1.7} 350 ${340-y} 620 ${154+y}
      S940 ${20+y*2.4} 1130 ${124+y}
      S1340 ${-10+y*1.6} 1460 ${20+y}`);
    $('#wave').append(path);
  }
}

function setTheme(light) {
  document.documentElement.classList.toggle('light', light);
  $('#theme').innerHTML = icon(light ? 'moon' : 'sun');
  label('#theme', t.theme[Number(light)]);
}

function toggleTheme() {
  const light = !document.documentElement.classList.contains('light');
  setTheme(light);
  try {
    localStorage.setItem('ko-theme', light ? 'light' : 'dark');
  } catch {
    // Depolama kapalıysa seçim yalnızca bu sayfada geçerli.
  }
}

function menu(open) {
  $('#nav').classList.toggle('open', open);
  $('#menu').setAttribute('aria-expanded', String(open));
  $('#menu').innerHTML = icon(open ? 'close' : 'menu');
}

function scrollSpy() {
  const last = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 130 || last) active = section;
  }
  for (const link of all('nav a')) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

// Komutlar yalnızca portfolyo verisi okur. Kullanıcı girdisi HTML olarak işlenmez.
function answer(command) {
  switch (command) {
    case 'help': return profile.commands.map((cmd, i) => cmd + ' — ' + t.help[i]);
    case 'whoami': return [profile.name, t.field, t.timeline[0][1], t.location];
    case 'projects': return projects.map((project, i) => '0' + (i + 1) + '  ' + project[language][0]);
    case 'skills': return toolsByLevel.map((items, i) => t.levels[i] + ' — ' + items.join(', '));
    case 'labs': return t.steps.map(step => step.join(' — '));
    case 'contact': return [$('#sample').hidden ? '' : t.sample, contact.email, ...all('#social a').map(a => a.href)].filter(Boolean);
    default: return [t.unknown];
  }
}

function renderLog() {
  const screen = $('#screen');
  screen.replaceChildren();
  for (const command of historyLog) {
    const line = document.createElement('div');
    line.className = 'line';
    line.innerHTML = '<b>kayra@portfolio</b><span>:</span>~$ ';
    line.append(command);
    screen.append(line);
    answer(command).forEach((text, i) => {
      const row = document.createElement('div');
      if (command === 'whoami') {
        const field = document.createElement('span');
        field.textContent = t.fields[i];
        row.append(field, '  →  ');
      }
      row.append(text);
      screen.append(row);
    });
  }
  // Son yanıt uzunsa ilk satırını görünür tut.
  const lastLine = all('#screen .line').at(-1);
  if (lastLine) screen.scrollTop = Math.max(0, lastLine.offsetTop - 12);
}

function run(value) {
  const command = value.trim().toLowerCase();
  if (!command) return;
  historyLog = command === 'clear' ? [] : [...historyLog, command].slice(-12);
  $('#cmd').value = '';
  renderLog();
  if (!window.matchMedia('(pointer: coarse)').matches) $('#cmd').focus({preventScroll: true});
}

function filterProjects(index) {
  category = index;
  all('#filters button').forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === index)));
  all('#cards button').forEach((btn, i) => {
    btn.hidden = index !== 0 && projects[i].category !== index;
  });
}

function renderProjects() {
  $('#filters').innerHTML = t.categories.map(name => `<button>${name}</button>`).join('');
  $('#cards').innerHTML = projects.map((project, index) => {
    const [title, goal] = project[language];
    return `<button class="card" aria-haspopup="dialog" data-index="${index}">
      <span class="cardtop">${icon(project.icon)}<span class="label">0${index+1} / ${t.categories[project.category]}</span>↗</span>
      <strong>${title}</strong><span class="desc">${goal}</span>
      <span class="tags">${project.tools.map(tool => `<span>${tool}</span>`).join('')}</span>
    </button>`;
  }).join('');
  filterProjects(category);
}

function showProject(index, trigger) {
  opener = trigger;
  const project = projects[index];
  const [title, goal, structure, takeaway] = project[language];
  const values = [goal, structure, project.tools.join(' · '), takeaway];
  $('#details').innerHTML = `<span class="label">0${index+1} / ${t.categories[project.category]}</span>
    <h2 id="detailTitle">${title}</h2>` +
    values.map((value, i) => `<h3>${t.details[i]}</h3><p>${value}</p>`).join('');
  $('dialog').showModal();
  $('dialog').scrollTop = 0;
}

function renderContact() {
  $('#copy span').textContent = contact.email;
  label('#copy', t.copy + ' ' + contact.email);
  $('#sample').hidden = !Object.values(contact).some(value => ['kayra-kullanici', 'eposta@ornek.com'].includes(value));
  $('#social').innerHTML = `<a href="https://github.com/${encodeURIComponent(contact.github)}">GitHub ↗</a>
    <a href="https://www.linkedin.com/in/${encodeURIComponent(contact.linkedin)}/">LinkedIn ↗</a>`;
}

async function copyEmail() {
  let copied = false;
  try {
    await navigator.clipboard.writeText(contact.email);
    copied = true;
  } catch {
    // Yerel dosyada pano API'si kapalıysa görünür metni seç.
    const selection = getSelection();
    selection.selectAllChildren($('#copy span'));
    try { copied = document.execCommand('copy'); } catch { copied = false; }
    if (copied) selection.removeAllRanges();
  }
  $('#toast').textContent = copied ? t.copied : t.failed;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').textContent = '', 2600);
}

const fields = all('#demo input, #demo textarea');
function checkField(field) {
  const value = field.value.trim();
  const checks = [value.length >= 2, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), value.length >= 10];
  const index = fields.indexOf(field);
  const valid = checks[index] && field.validity.valid;
  field.setAttribute('aria-invalid', String(!valid));
  $('#' + field.id + 'Error').textContent = valid ? t.ok : t.errors[index];
  return valid;
}

function checkForm(event) {
  event.preventDefault();
  const invalid = fields.filter(field => !checkField(field));
  $('output').textContent = invalid.length ? '' : t.success;
  invalid[0]?.focus();
}

// Dil değişirken filtreyi, terminal geçmişini ve form girdilerini koru.
function render() {
  t = translations[language];
  document.documentElement.lang = language;
  document.title = profile.name + ' | ' + t.role;
  all('[data-t]').forEach(el => el.textContent = t[el.dataset.t] ?? profile[el.dataset.t]);
  $('#nav').innerHTML = sections.map((section, i) => `<a href="#${section.id}">${t.nav[i]}</a>`).join('');
  all('section > h2').forEach((el, i) => {
    el.innerHTML = `<span>0${i+1} /</span> ${t.headings[i]}`;
  });
  label('#language', t.language);
  label('#menu', t.menu);
  label('#filters', t.filter);
  label('#close', t.close);
  label('#cmd', t.cmd);
  label('#command button', t.run);
  label('#screen', t.session);
  $('#cmd').placeholder = t.cmd;
  $('#toast').textContent = '';
  setTheme(document.documentElement.classList.contains('light'));
  $('#focus').innerHTML = t.focus.map(([title, info], i) =>
    `<div>${icon(['pulse','shell','key'][i])}<strong>${title}</strong>${info}</div>`).join('');
  $('#timeline').innerHTML = t.timeline.map(([type, title, desc]) =>
    `<li><span class="label">${type}</span><h3>${title}</h3>${desc}</li>`).join('');
  $('#inventory').innerHTML = toolsByLevel.map((items, i) =>
    `<article><h3>${t.levels[i]}</h3><div class="tags">${items.map(item => `<span>${item}</span>`).join('')}</div></article>`).join('');
  $('#languages').innerHTML = t.languages.map(lang => `<span>${lang}</span>`).join('');
  $('#steps').innerHTML = t.steps.map(([title, desc]) => `<li><h3>${title}</h3>${desc}</li>`).join('');
  $('#certs').innerHTML = certificates.map(([title, issuer, date]) =>
    `<li><span class="label">${date}</span><h3>${title}</h3>${issuer}</li>`).join('');
  renderContact();
  renderLog();
  renderProjects();
  fields.filter(field => field.hasAttribute('aria-invalid')).forEach(checkField);
  if ($('output').textContent) $('output').textContent = t.success;
  scrollSpy();
}

// Sabit kapsayıcılara olay bağlamak dil değişiminde tekrar bağlama ihtiyacını kaldırır.
function bindEvents() {
  $('#language').onclick = () => {
    language = language === 'tr' ? 'en' : 'tr';
    render();
  };
  $('#theme').onclick = toggleTheme;
  $('#menu').onclick = () => {
    const open = !$('#nav').classList.contains('open');
    menu(open);
    if (open) $('#nav a').focus();
  };
  document.addEventListener('click', event => {
    // Düğmenin simgesi menu() içinde yenilendiği için event.target DOM'dan kopar. Bu yüzden olay yolunu kullan.
    if ($('#nav').classList.contains('open') && !event.composedPath().includes($('#menu'))) menu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && $('#nav').classList.contains('open')) {
      menu(false);
      $('#menu').focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('header')) menu(false);
  });
  window.addEventListener('scroll', scrollSpy, {passive: true});
  window.addEventListener('resize', () => { menu(false); scrollSpy(); });
  $('#command').onsubmit = event => { event.preventDefault(); run($('#cmd').value); };
  $('#quick').onclick = event => {
    if (event.target.matches('button')) run(event.target.textContent);
  };
  $('#filters').onclick = event => {
    if (event.target.matches('button')) filterProjects(all('#filters button').indexOf(event.target));
  };
  $('#cards').onclick = event => {
    const card = event.target.closest('button');
    if (card) showProject(Number(card.dataset.index), card);
  };
  $('#portal').onclick = () => showProject(projects.findIndex(project => project.icon === 'web'), $('#portal'));
  $('#close').onclick = () => $('dialog').close();
  $('dialog').onclick = event => {
    if (event.target === $('dialog')) $('dialog').close();
  };
  $('dialog').onclose = () => opener?.focus({preventScroll: true});
  $('#copy').onclick = copyEmail;
  $('#demo').onsubmit = checkForm;
  fields.forEach(field => {
    field.onblur = () => checkField(field);
    field.oninput = () => {
      $('output').textContent = '';
      if (field.hasAttribute('aria-invalid')) checkField(field);
    };
  });
}

all('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
$('#quick').innerHTML = profile.commands.map(cmd => `<button>${cmd}</button>`).join('');
try { setTheme(localStorage.getItem('ko-theme') === 'light'); }
catch { setTheme(false); }
drawWave();
render();
bindEvents();
window.addEventListener('load', scrollSpy);
