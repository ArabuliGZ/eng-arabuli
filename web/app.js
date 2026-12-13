import { times, forms, pronouns, lesson } from './grammar.js';

const $ = selector => document.querySelector(selector);
const icon = id => '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>';
const state = {
  time: 'Present', form: 'Simple', subject: 3, example: 0,
  kind: 'regular', modal: 'can', question: 'general', word: '',
};
const kinds = { regular: 'Обычный', be: 'To be', modal: 'Модальный' };
const questions = { general: 'Общий', special: 'Специальный', subject: 'К подлежащему' };
let statusTimer;
const definition = $('#definition');

function notify(message) {
  clearTimeout(statusTimer);
  $('#status').textContent = message;
  $('#status').hidden = false;
  statusTimer = setTimeout(() => { $('#status').hidden = true; }, 2700);
}

function choices(parent, field, options, label) {
  const group = $(parent);
  group.dataset.field = field;
  group.replaceChildren();
  options.forEach(key => {
    const button = document.createElement('button');
    button.innerHTML = label ? label(key) : key;
    button.dataset.value = key;
    button.onclick = () => {
      if (field === 'kind' && key !== state.kind) state.example = 0;
      if (field === 'form' && key !== 'Simple') state.kind = 'regular';
      state[field] = key;
      render();
    };
    group.append(button);
  });
}
choices('#times', 'time', Object.keys(times), time => '<span>' + times[time] + '</span><small lang="en">' + time + '</small>');
choices('#forms', 'form', forms, form => '<span lang="en">' + form + '</span>' + icon('check'));
choices('#kinds', 'kind', Object.keys(kinds), key => '<span>' + kinds[key] + '</span><small lang="en"></small>');
choices('#modals', 'modal', ['can', 'should', 'must']);
choices('#subjects', 'subject', [...pronouns.keys()], key => '<span lang="en">' + pronouns[key] + '</span>');
const subjectButtons = [...$('#subjects').children];

function renderSubjectGroups(groups) {
  const picker = $('#subjects');
  const layout = groups.map(group => group.label).join('|');
  if (picker.dataset.layout === layout) return;
  picker.dataset.layout = layout;
  picker.replaceChildren(...groups.map(({ label, subjects }) => {
    const frame = document.createElement('div');
    frame.className = 'subject-group';
    frame.setAttribute('role', 'group');
    frame.setAttribute('aria-label', label);
    frame.style.gridColumn = 'span ' + subjects.length;
    const caption = document.createElement('span');
    caption.className = 'agreement';
    caption.lang = 'en';
    caption.textContent = label;
    frame.append(caption, ...subjects.map(index => subjectButtons[index]));
    return frame;
  }));
}
$('#example').onclick = () => {
  state.example++;
  render();
};

function drawTimeline() {
  const x = { Past: 83, Present: 186, Future: 289 }[state.time];
  const simple = state.form === 'Simple';
  const ongoing = state.form.includes('Continuous');
  const perfect = state.form.includes('Perfect');
  const stateVerb = simple && state.kind !== 'regular';
  const repeated = simple && !stateVerb && state.time === 'Present';
  const dot = (cx, r) => '<circle cx="' + cx + '" cy="53" r="' + r + '" fill="#ed8732"/>';
  let marks;
  if (repeated) {
    marks = [39, 88, 137, 186, 235, 284, 333].map(pos => dot(pos, 5.6)).join('');
  } else if (stateVerb) {
    marks = `<path d="M${x-50} 53h100" stroke="#f8ac5a" stroke-width="8" stroke-linecap="round"/>${dot(x, 6)}`;
  } else if (simple) {
    marks = dot(x, 6);
  } else {
    const start = perfect ? x - 61 : x - 43;
    const end = perfect ? x : x + 43;
    marks = `<path d="M${start} 53H${end}" stroke="#ffcf96" stroke-width="16" stroke-linecap="round"/>
      <path d="M${start} 53H${end}" stroke="#dc7722" stroke-width="3" ${ongoing ? '' : 'stroke-dasharray="4 5"'}/>
      ${dot(start, 5)}${dot(end, 5)}`;
    if (perfect && !ongoing) marks += `<path d="m${x-6} 23 5 5 9-11" stroke="#dc7722" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  const description = repeated ? 'Действие регулярно повторяется'
    : stateVerb ? 'Состояние или возможность' : simple ? 'Одно событие' : perfect ? (ongoing ? 'Процесс до выбранного момента' : 'Результат к выбранному моменту') : 'Процесс в выбранный момент';
  $('#timeline').innerHTML = `<svg viewBox="0 0 372 108" role="img" aria-label="${description}. ${times[state.time]} время.">
    <g fill="none" stroke="#9ca4b0" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 53H361m-7-6 7 6-7 6"/>
      <path d="M186 17V75" stroke="${state.time === 'Present' ? '#e98a3a' : '#9ca4b0'}" stroke-dasharray="3 5"/>
    </g>
    <circle cx="${x}" cy="53" r="13" fill="#ffead0" stroke="#f8ac5a" stroke-width="1.3"/>
    ${marks}
    <g text-anchor="middle" font-size="13">
      ${['Past', 'Now', 'Future'].map((name, i) => `<text x="${[55,186,317][i]}" y="91" fill="${Object.keys(times)[i] === state.time ? '#ba540b' : '#697282'}" font-weight="${Object.keys(times)[i] === state.time ? 650 : 500}">${name}</text>`).join('')}
    </g>
  </svg>`;
}

function showDefinition(button, token) {
  const isSame = definition.matches(':popover-open') && definition.source === button;
  definition.hidePopover();
  if (isSame) return;
  definition.source = button;
  definition.innerHTML = `<strong>${token.label}${token.formula ? ' · ' + token.formula : ''}</strong><p>${token.info}</p>`;
  definition.showPopover({ source: button });
  const rect = button.getBoundingClientRect();
  const left = Math.min(innerWidth - definition.offsetWidth - 14, rect.left + (rect.width - definition.offsetWidth) / 2);
  const above = rect.top - definition.offsetHeight - 8;
  definition.style.left = Math.max(12, left) + 'px';
  definition.style.top = (above < 10 ? rect.bottom + 8 : above) + 'px';
}
window.addEventListener('resize', () => definition.hidePopover());
window.addEventListener('scroll', () => definition.hidePopover(), { passive: true });

function makeSection(title, index) {
  const section = document.createElement('section');
  section.className = 'sentence type-' + index;
  const selectors = index === 2 ? `
    <div id="questions" role="group" class="switch" aria-label="Тип вопроса"></div>
    <div id="words" role="group" class="switch" aria-label="Вопросительное слово" hidden></div>` : '';
  section.innerHTML = `
    <div class="row-title">
      <h2><span class="sign" aria-hidden="true">${['+', '−', '?'][index]}</span>${title}</h2>
      ${selectors}
      <button class="copy icon-btn" title="Скопировать предложение">${icon('copy')}</button>
    </div>
    <div class="structure" role="group"></div>
    <p class="translation"></p>`;
  const copy = section.querySelector('.copy');
  const structure = section.querySelector('.structure');
  let reset;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(structure.getAttribute('aria-label'));
      copy.innerHTML = icon('check');
      copy.classList.add('copied');
      clearTimeout(reset);
      reset = setTimeout(() => { copy.innerHTML = icon('copy'); copy.classList.remove('copied'); }, 1600);
    } catch {
      notify('Браузер не разрешил копирование.');
    }
  };
  $('#sentences').append(section);
  return section;
}

function renderSentences(rows) {
  definition.hidePopover();
  const sentences = $('#sentences');
  sentences.dataset.length = Math.max(...rows.map(row => row.parts.length));
  rows.forEach((item, index) => {
    const section = sentences.children[index] || makeSection(item.title, index);
    section.querySelector('.copy').setAttribute('aria-label', 'Скопировать предложение «' + item.english + '»');
    section.querySelector('.translation').textContent = item.russian;
    const structure = section.querySelector('.structure');
    structure.setAttribute('aria-label', item.english);
    structure.replaceChildren();
    item.parts.forEach((token, i) => {
      const group = document.createElement('div');
      group.className = 'term';
      if (i) group.innerHTML = '<span class="join" aria-hidden="true">+</span>';
      const button = document.createElement('button');
      button.className = 'block ' + token.role;
      const code = token.formula ? '<span class="code"> · ' + token.formula + '</span>' : '';
      button.innerHTML = `<strong lang="en">${token.word}</strong><span>${token.label}${code}</span>`;
      button.setAttribute('aria-description', token.info);
      button.popoverTargetElement = definition;
      button.onclick = event => {
        event.preventDefault();
        showDefinition(button, token);
      };
      group.append(button);
      if (i === item.parts.length - 1) {
        group.insertAdjacentHTML('beforeend', '<span class="punctuation">' + item.punctuation + '</span>');
      }
      structure.append(group);
    });
  });
}

function render() {
  const view = lesson(state);
  state.word = view.word;
  renderSubjectGroups(view.subjectGroups);
  renderSentences(view.rows);
  if (!$('#questions').children.length) {
    choices('#questions', 'question', Object.keys(questions), key => questions[key]);
  }
  if ($('#words').dataset.options !== view.words.join('|')) {
    choices('#words', 'word', view.words);
    $('#words').dataset.options = view.words.join('|');
  }
  $('#words').hidden = state.question !== 'special';
  $('#kind-picker').hidden = state.form !== 'Simple';
  $('#modals').hidden = state.kind !== 'modal' || state.time !== 'Present';
  const hints = {
    Present: ['play', 'am, is, are', 'can, should…'],
    Past: ['played', 'was, were', 'could'],
    Future: ['will play', 'will be', 'will be able to'],
  };
  document.querySelectorAll('#kinds small').forEach((el, i) => { el.textContent = hints[state.time][i]; });
  for (const group of document.querySelectorAll('[data-field]')) {
    for (const button of group.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', button.dataset.value === String(state[group.dataset.field]));
    }
  }
  $('#tense').textContent = view.heading;
  $('#description').textContent = view.description;
  $('#markers').innerHTML = view.markers.map(word => '<span>' + word + '</span>').join('');
  $('#rule').innerHTML = view.tips.map(text => '<p>' + text + '</p>').join('');
  drawTimeline();
}

render();
