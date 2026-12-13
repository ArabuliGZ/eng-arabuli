export const times = { Past: 'Прошедшее', Present: 'Настоящее', Future: 'Будущее' };
export const forms = ['Simple', 'Continuous', 'Perfect', 'Perfect Continuous'];
export const pronouns = ['I', 'You', 'He', 'She', 'It', 'We', 'They'];
const translations = ['Я', 'Ты', 'Он', 'Она', 'Оно', 'Мы', 'Они'];
const beNow = ['am', 'are', 'is', 'is', 'is', 'are', 'are'];
const beThen = ['was', 'were', 'was', 'was', 'was', 'were', 'were'];
const beTips = {
  Present: 'He, she, it → <b>is</b><br>I → <b>am</b><br>You, we, they → <b>are</b>',
  Past: 'He, she, it, I → <b>was</b><br>You, we, they → <b>were</b>',
};

export const rules = {
  'Present Simple': {
    description: 'Привычки, регулярные действия и факты.',
    markers: ['always', 'usually', 'often', 'every day'],
    tips: [
      'He, she, it → <b>V₁ + s / es</b><br>I, you, we, they → <b>V₁</b>',
      '<b>Does</b> + he, she, it + <b>V₁</b>?<br><b>Do</b> + I, you, we, they + <b>V₁</b>?',
    ],
  },
  'Past Simple': {
    description: 'Действие началось и закончилось в прошлом.',
    markers: ['yesterday', 'last week', 'two days ago'],
    tips: [
      'В утверждении берём вторую форму глагола <b>V₂</b>. У правильных глаголов добавляем <b>-ed</b>.',
      'После <b>did</b> используем начальную форму <b>V₁</b>.',
    ],
  },
  'Future Simple': {
    description: 'Прогнозы, обещания и решения в момент речи.',
    markers: ['tomorrow', 'next week', 'soon'],
    tips: [
      'После <b>will</b> ставим начальную форму глагола <b>V₁</b> для любого подлежащего.',
      'Сокращение для <b>will not</b> — <b>won’t</b>.',
    ],
  },
  'Present Continuous': {
    description: 'Действие происходит сейчас или в этот период.',
    markers: ['now', 'right now', 'at the moment'],
    tips: [
      beTips.Present,
      'В <b>She is teaching</b> глагол <b>is</b> помогает образовать Continuous. В <b>She is a teacher</b> это связка (Simple → To be).',
    ],
  },
  'Past Continuous': {
    description: 'Действие длилось в определённый момент в прошлом.',
    markers: ['at 5 yesterday', 'while', 'when'],
    tips: [
      beTips.Past,
      'К основному глаголу добавляем <b>-ing</b>.',
    ],
  },
  'Future Continuous': {
    description: 'Действие будет в процессе в определённый момент.',
    markers: ['this time tomorrow', 'at 5 tomorrow'],
    tips: [
      'Для всех подлежащих используем <b>will be</b> и глагол с <b>-ing</b>.',
      'В вопросе перед подлежащим ставим только <b>will</b>.',
    ],
  },
  'Present Perfect': {
    description: 'Сейчас важен результат или опыт.',
    markers: ['already', 'just', 'yet', 'ever'],
    tips: [
      'He, she, it → <b>has</b><br>I, you, we, they → <b>have</b>',
      'Дальше ставим третью форму глагола <b>V₃</b>. Например, <b>write → written</b>.',
    ],
  },
  'Past Perfect': {
    description: 'Действие завершилось до другого момента в прошлом.',
    markers: ['by then', 'before', 'by the time'],
    tips: [
      'Для любого подлежащего берём <b>had</b> и третью форму глагола <b>V₃</b>.',
      'В вопросе <b>had</b> ставим перед подлежащим.',
    ],
  },
  'Future Perfect': {
    description: 'Действие завершится к определённому моменту в будущем.',
    markers: ['by tomorrow', 'by Friday', 'by then'],
    tips: [
      'Используем <b>will have</b> и третью форму глагола <b>V₃</b>.',
      'В вопросе перед подлежащим ставим только <b>will</b>.',
    ],
  },
  'Present Perfect Continuous': {
    description: 'Ещё идёт или только что закончилось.',
    markers: ['since Monday', 'for an hour', 'lately'],
    tips: [
      'He, she, it → <b>has been</b><br>I, you, we, they → <b>have been</b>',
      'Добавляем глагол с <b>-ing</b>. В вопросе переносим в начало только <b>have</b> или <b>has</b>.',
    ],
  },
  'Past Perfect Continuous': {
    description: 'Действие длилось до определённого момента в прошлом.',
    markers: ['for hours', 'since morning', 'before'],
    tips: [
      'Используем <b>had been</b> и глагол с <b>-ing</b>.',
      'В вопросе перед подлежащим ставим только <b>had</b>.',
    ],
  },
  'Future Perfect Continuous': {
    description: 'Как долго действие продлится к моменту в будущем.',
    markers: ['by then', 'by next year', 'for two years'],
    tips: [
      'После <b>will have been</b> ставим глагол с <b>-ing</b>.',
      'В вопросе в начало переносим только <b>will</b>. Частица <b>not</b> в отрицании идёт сразу после <b>will</b>.',
    ],
  },
};

// English forms, object, Russian forms (1st/2nd/3rd singular, 1st/3rd
// plural), masculine past, complement and optional irregular infinitive.
const regular = [
  ['play plays played played playing', 'tennis', 'играю играешь играет играем играют', 'играл', 'в теннис'],
  ['drink drinks drank drunk drinking', 'coffee', 'пью пьёшь пьёт пьём пьют', 'пил', 'кофе'],
  ['watch watches watched watched watching', 'films', 'смотрю смотришь смотрит смотрим смотрят', 'смотрел', 'фильмы'],
  ['write writes wrote written writing', 'letters', 'пишу пишешь пишет пишем пишут', 'писал', 'письма'],
  ['study studies studied studied studying', 'English', 'учу учишь учит учим учат', 'учил', 'английский'],
  ['read reads read read reading', 'books', 'читаю читаешь читает читаем читают', 'читал', 'книги'],
  ['teach teaches taught taught teaching', 'English', 'преподаю преподаёшь преподаёт преподаём преподают', 'преподавал', 'английский'],
];
const animal = [
  ['eat eats ate eaten eating', 'fish', 'ест', 'ел', 'рыбу', 'есть'],
  ['drink drinks drank drunk drinking', 'water', 'пьёт', 'пил', 'воду'],
  ['chase chases chased chased chasing', 'birds', 'гоняет', 'гонял', 'птиц'],
];
// Completed actions need a different aspect in Russian.
const completed = [
  ['write writes wrote written writing', 'the letter', 'напишу напишешь напишет напишем напишут', 'написал', 'письмо'],
  ['read reads read read reading', 'the book', 'прочитаю прочитаешь прочитает прочитаем прочитают', 'прочитал', 'книгу'],
  ['finish finishes finished finished finishing', 'the work', 'закончу закончишь закончит закончим закончат', 'закончил', 'работу'],
  ['buy buys bought bought buying', 'the tickets', 'куплю купишь купит купим купят', 'купил', 'билеты'],
];
const completedAnimal = [
  ['eat eats ate eaten eating', 'the fish', 'съест', 'съел', 'рыбу'],
  ['drink drinks drank drunk drinking', 'the water', 'выпьет', 'выпил', 'воду'],
  ['find finds found found finding', 'food', 'найдёт', 'нашёл', 'еду'],
];
const duration = [
  ['wait waits waited waited waiting', 'for an hour', 'жду ждёшь ждёт ждём ждут', 'ждал', 'час'],
  ['work works worked worked working', 'for two hours', 'работаю работаешь работает работаем работают', 'работал', 'два часа'],
  ['sleep sleeps slept slept sleeping', 'for an hour', 'сплю спишь спит спим спят', 'спал', 'час'],
];

const bePeople = ['teacher', 'home', 'ready'];
const beThings = ['outside', 'ready', 'home'];
const activities = [
  ['swim', '', 'плавать'],
  ['play', 'tennis', 'играть', 'в теннис'],
  ['read', 'the book', 'читать', 'книгу'],
  ['open', 'the door', 'открыть', 'дверь'],
];
const animalActivities = [
  ['swim', '', 'плавать'],
  ['run', '', 'бегать'],
  ['eat', 'fish', 'есть', 'рыбу'],
];
const endings = ['(а)', '(а)', '', 'а', 'о', 'и', 'и'];
const willBe = ['буду', 'будешь', 'будет', 'будет', 'будет', 'будем', 'будут'];
const modalTranslations = {
  can: ['могу', 'можешь', 'может', 'может', 'может', 'можем', 'могут'],
  could: ['мог(ла)', 'мог(ла)', 'мог', 'могла', 'могло', 'могли', 'могли'],
  must: ['должен (должна)', 'должен (должна)', 'должен', 'должна', 'должно', 'должны', 'должны'],
  able: ['смогу', 'сможешь', 'сможет', 'сможет', 'сможет', 'сможем', 'смогут'],
};
const dative = ['мне', 'тебе', 'ему', 'ей', 'ему', 'нам', 'им'];
const shortForms = {
  do: 'don’t', does: 'doesn’t', did: 'didn’t', is: 'isn’t', are: 'aren’t',
  was: 'wasn’t', were: 'weren’t', have: 'haven’t', has: 'hasn’t', had: 'hadn’t', will: 'won’t',
  could: 'couldn’t', should: 'shouldn’t', must: 'mustn’t',
};
const wordMeanings = {
  When: 'когда', What: 'что', Where: 'где', Why: 'почему', How: 'как',
  'How long': 'как долго',
};
const part = (role, word, label, info) => ({ role, word, label, info });
const aux = word => part('aux', word, 'Вспом. глагол',
  'Часть сказуемого. В общем вопросе первый вспомогательный глагол ставим перед подлежащим.');
const object = word => part('object', word, 'Дополнение',
  'Обозначает то, на что направлено действие. Если спрашиваем об этом слове, заменяем его вопросительным словом.');
const capitalize = text => text[0].toUpperCase() + text.slice(1);
const phrase = (...words) => words.filter(Boolean).join(' ');
const isThird = s => s >= 2 && s <= 4;
const asBase = (verb, info) => ({ ...part('verb', verb, 'Глагол', info), formula: 'V₁' });
const tenseName = ctx => ctx.time + ' ' + ctx.form;

function beForms(time, s) {
  if (time === 'Future') return ['will', 'be'];
  return [time === 'Present' ? beNow[s] : beThen[s]];
}

// Keep I between the two triples. It can join either one (was / do)
// or stand alone (am), without moving any of the pronoun buttons.
const subjectOrder = ['He', 'She', 'It', 'I', 'You', 'We', 'They'].map(word => pronouns.indexOf(word));

function auxiliaries(time, form, s) {
  const future = time === 'Future';
  if (form === 'Simple') {
    if (future) return ['will'];
    if (time === 'Past') return ['did'];
    return [isThird(s) ? 'does' : 'do'];
  }
  if (form === 'Continuous') return beForms(time, s);
  const verbs = future ? ['will', 'have'] : [time === 'Past' ? 'had' : isThird(s) ? 'has' : 'have'];
  if (form === 'Perfect Continuous') verbs.push('been');
  return verbs;
}

function subjectGroups({ kind, modal, time, form }) {
  const labels = { do: 'V₁ · do', does: 'V₁ + s/es · does', did: 'V₂ · did' };
  const groups = [];
  for (const s of subjectOrder) {
    let verbs;
    if (kind === 'modal') verbs = modal === 'able' ? 'will be able to' : modal;
    else if (kind === 'be') verbs = beForms(time, s).join(' ');
    else verbs = auxiliaries(time, form, s).join(' ');
    const label = labels[verbs] ?? verbs;
    if (groups.at(-1)?.label !== label) groups.push({ label, subjects: [] });
    groups.at(-1).subjects.push(s);
  }
  return groups;
}

function pickExample({ kind, form, subject, example }) {
  const thing = subject === 4;
  let pool;
  if (kind === 'be') pool = thing ? beThings : bePeople;
  else if (kind === 'modal') pool = thing ? animalActivities : activities;
  else if (form === 'Perfect Continuous') pool = duration;
  else if (form === 'Perfect') pool = thing ? completedAnimal : completed;
  else pool = thing ? animal : regular;
  return pool[example % pool.length];
}

// Only offer questions that make sense with the selected complement.
function availableWords({ kind, time, form, sample }) {
  if (kind === 'be') {
    if (sample === 'teacher') return ['Why', 'Where'];
    if (sample === 'ready') return ['When', 'Why'];
    return ['Where', 'When', 'Why'];
  }
  if (kind === 'modal') {
    return sample[1] ? ['When', 'What', 'Where', 'Why', 'How'] : ['Where', 'When', 'Why', 'How'];
  }
  if (form === 'Perfect Continuous') return ['How long', 'Why'];
  if (form === 'Perfect') return ['What', 'Where', 'Why', 'How'];
  if (form === 'Continuous' && time !== 'Future') return ['What', 'Where', 'Why', 'How'];
  return ['When', 'What', 'Where', 'Why', 'How'];
}

function beGuide(time) {
  const present = time === 'Present';
  const future = time === 'Future';
  const forms = present ? ['am', 'is', 'are'] : future ? ['will be', 'will not be'] : ['was', 'were'];
  return {
    description: 'Профессия, местонахождение или состояние.',
    markers: forms,
    tips: future
      ? ['В будущем используем <b>will be</b>. В вопросе переносим вперёд только <b>will</b>.']
      : [beTips[time], 'Ставим <b>not</b> после связки. <b>' + (present ? 'Do и does' : 'Did') + '</b> не нужны.'],
  };
}

function modalGuide(modal) {
  const definitions = {
    can: ['Can', 'Умение или возможность в настоящем.', 'can + not → cannot', 'can’t'],
    could: ['Could', 'Умение или возможность в прошлом.', 'could not', 'couldn’t'],
    should: ['Should', 'Совет или рекомендация.', 'should not', 'shouldn’t'],
    must: ['Must', 'Обязанность или строгий запрет.', 'must not', 'mustn’t'],
  };
  if (modal === 'able') {
    return {
      heading: 'Will be able to',
      description: 'Как сказать «смогу» в будущем.',
      markers: ['will be able to', 'won’t be able to'],
      tips: ['У <b>can</b> нет формы будущего времени. Для будущей возможности берём <b>will be able to + V₁</b>.'],
    };
  }
  const [heading, description, negative, contraction] = definitions[modal];
  const tips = ['<b>' + heading + ' + V₁</b> без <b>to</b> и <b>-s</b>. Вспомогательный <b>do</b> не нужен.'];
  if (modal === 'must') tips.push('<b>Must not</b> означает «нельзя».');
  if (modal === 'can') tips.push('<b>Cannot</b> пишем слитно. Краткая форма — <b>can’t</b>.');
  return { heading, description, markers: [modal + ' + V₁', negative, contraction], tips };
}

function guideFor(ctx) {
  const { kind, time, form, modal, question, word, subject } = ctx;
  let guide = rules[tenseName(ctx)];
  if (kind === 'be') guide = beGuide(time);
  if (kind === 'modal') guide = modalGuide(modal);
  let hint;
  if (question === 'subject') {
    const who = subject === 4 ? 'What' : 'Who';
    hint = '<b>' + who + '</b> заменяет подлежащее. Порядок слов как в утверждении.';
    if (kind === 'regular' && form === 'Simple' && time !== 'Future') {
      hint = time === 'Present'
        ? '<b>' + who + '</b> — подлежащее. Берём глагол как с <b>he / she / it</b>, без <b>do</b> и <b>does</b>.'
        : 'После <b>' + who + '</b> ставим <b>V₂</b>. В таком вопросе <b>did</b> не нужен.';
    }
  } else if (question === 'special') {
    if (word === 'What') hint = '<b>What</b> заменяет дополнение. Его больше не повторяем в конце.';
    else if (word === 'Where' && kind === 'be' && ctx.sample !== 'teacher') hint = '<b>Where</b> заменяет указание места. Ставим его перед общим вопросом.';
    else if (word === 'How long') hint = '<b>How long</b> заменяет длительность, например <b>for an hour</b>.';
    else hint = '<b>' + word + '</b> (' + wordMeanings[word] + ') ставим перед общим вопросом.';
  }
  return {
    ...guide,
    heading: guide.heading || tenseName(ctx), hint,
    tips: hint ? [guide.tips[0], hint] : guide.tips,
  };
}

// A question about the subject keeps affirmative word order. For agreement,
// Who / What takes the same verb form as a singular third-person pronoun.
function regularClause({ sample, time, form }, row) {
  const { s, negative, invert, word } = row;
  const [base, third, past, participle, ing] = sample[0].split(' ');
  const present = time === 'Present';
  const future = time === 'Future';
  const perfect = form === 'Perfect';
  const timed = form === 'Perfect Continuous';
  const singular = isThird(s);
  const noHelper = form === 'Simple' && !future && !negative && !invert;
  const helpers = noHelper ? [] : auxiliaries(time, form, s);
  let verb = base;
  let formula = 'V₁';
  let info = 'V₁ — начальная форма без to. После do, does, did или will окончание не добавляем.';
  if (noHelper) {
    if (!present) {
      verb = past;
      formula = 'V₂';
      info = 'V₂ — вторая форма глагола. У правильных глаголов она заканчивается на -ed. Формы неправильных глаголов нужно запомнить.';
    } else if (singular) {
      verb = third;
      formula = third.endsWith('ies') ? 'y → ies' : third === base + 'es' ? 'V₁ + es' : 'V₁ + s';
      info = 'В Present Simple с he, she, it добавляем -s или -es. После согласной конечная y меняется на ies.';
    } else {
      info = 'С I, you, we, they в Present Simple берём начальную форму глагола без to.';
    }
  } else if (form !== 'Simple') {
    verb = perfect ? participle : ing;
    formula = perfect ? 'V₃' : 'V-ing';
    info = perfect
      ? 'V₃ — третья форма глагола. Например, write → written, finish → finished.'
      : 'К смысловому глаголу добавляем -ing. Например, play → playing, write → writing.';
  }
  const action = part('verb', verb, helpers.length ? 'Глагол' : 'Сказуемое', info);
  action.formula = formula;
  const tail = [action];
  if (timed && word !== 'How long') {
    tail.push(part('time', negative ? 'for long' : sample[1], 'Длительность', 'Это обстоятельство времени. Оно отвечает на вопрос «Как долго?». В отрицании not … for long означает «недолго».'));
  } else if (!timed && word !== 'What') {
    tail.push(object(sample[1]));
  }

  const [, , nonPast, pastRu, complement, infinitive] = sample;
  let actionRu;
  if (time === 'Past' || (perfect && present)) actionRu = pastRu + endings[s];
  else if (future && !perfect) actionRu = willBe[s] + ' ' + (infinitive || pastRu.slice(0, -1) + 'ть');
  else {
    const forms = nonPast.split(' ');
    actionRu = forms.length === 1 ? forms[0] : forms[[0, 1, 2, 2, 2, 3, 4][s]];
  }
  const context = {
    Simple: {},
    Continuous: {Past: 'в тот момент', Present: 'сейчас', Future: 'в это время'},
    Perfect: {Past: 'к тому моменту', Future: 'к тому моменту'},
    'Perfect Continuous': {Past: 'к тому моменту', Future: 'к тому времени'},
  }[form][time];
  const when = word === 'When' ? '' : context;
  const what = base === 'play' ? 'во что' : base === 'chase' ? 'кого' : 'что';
  const ending = timed
    ? word !== 'How long' && (negative ? 'совсем недолго' : 'уже ' + complement)
    : word !== 'What' && complement;
  const ru = phrase(word === 'What' ? what : wordMeanings[word], row.actorRu, when,
    negative && !timed && 'не', actionRu, ending);
  return { heads: helpers.map(aux), tail, ru };
}

function beClause({ time, sample }, { s, negative, question, word, actorRu }) {
  const present = time === 'Present';
  const future = time === 'Future';
  const be = beForms(time, s).at(-1);
  const link = part('link', be, 'Связка', 'Форма to be связывает подлежащее с профессией, признаком или местом. В Present и Past Simple сама связка образует вопрос и отрицание.');
  const heads = future ? [aux('will'), link] : [link];
  const location = sample === 'home' || sample === 'outside';
  const plural = s >= 5;
  const teacher = s === 3 ? 'учительница' : plural ? 'учителя' : 'учитель';
  const teacherCase = s === 3 ? 'учительницей' : plural ? 'учителями' : 'учителем';
  const values = {
    teacher: [plural ? 'teachers' : 'a teacher', present ? teacher : teacherCase],
    home: ['at home', 'дома'],
    outside: ['outside', 'на улице'],
    ready: ['ready', ['готов(а)', 'готов(а)', 'готов', 'готова', 'готово', 'готовы', 'готовы'][s]],
  };
  const [english, russian] = values[sample];
  const omitPlace = word === 'Where' && location;
  const tail = omitPlace ? [] : [location
    ? part('place', english, 'Место', 'Обстоятельство места отвечает на вопрос «Где?».')
    : part('complement', english, 'Именная часть', sample === 'teacher'
      ? 'Именная часть сказуемого называет профессию. Перед названием профессии в единственном числе ставим a или an.'
      : 'Прилагательное ready — именная часть сказуемого. Оно описывает состояние подлежащего.')];
  const copula = present ? '' : future ? willBe[s] : 'был' + endings[s];
  let ru;
  if (word === 'Where' && sample === 'teacher') {
    const work = ['работаю', 'работаешь', 'работает', 'работает', 'работает', 'работаем', 'работают'];
    const action = present ? work[s] : future ? willBe[s] + ' работать' : 'работал' + endings[s];
    ru = phrase('где', actorRu, action, teacherCase);
  } else {
    ru = phrase(wordMeanings[word], actorRu, present && sample === 'teacher' && !negative && !question && '—',
      negative && 'не', copula, !omitPlace && russian);
  }
  return { heads, tail, ru };
}

function modalClause({ sample, modal }, { s, negative, word, subjectQuestion, actorRu }) {
  const [verb, noun, infinitive, complement] = sample;
  const future = modal === 'able';
  const heads = future
    ? [aux('will'), part('link', 'be able to', 'Возможность', 'Will be able to означает «смогу». После to ставим начальную форму глагола.')]
    : [part('modal', modal, 'Модальный', 'Модальный глагол сам образует вопрос и отрицание. Вспомогательный do не нужен.')];
  const tail = [asBase(verb, future ? 'После be able to ставим начальную форму глагола.' : 'После ' + modal + ' ставим глагол без to и без окончания -s.')];
  if (noun && word !== 'What') tail.push(object(noun));
  const wh = word === 'What' && verb === 'play' ? 'во что' : wordMeanings[word];
  let beginning;
  if (modal === 'should' || (modal === 'must' && negative)) {
    const actor = subjectQuestion ? (s === 4 ? 'чему' : 'кому') : dative[s];
    beginning = phrase(actor, modal === 'must' ? 'нельзя' : negative ? 'не стоит' : 'стоит');
  } else {
    beginning = phrase(actorRu, negative && 'не', modalTranslations[modal][s]);
  }
  return { heads, tail, ru: phrase(wh, beginning, infinitive, word !== 'What' && complement) };
}

function negate(heads) {
  const first = heads[0].word;
  if (first === 'can') {
    const not = part('negative', 'not', 'Частица', 'В схеме can и not показаны отдельно. В предложении пишем cannot или can’t.');
    return [heads[0], { ...not, joinPrevious: true }];
  }
  const short = first === 'am' ? 'I am not → I’m not' : first + ' not → ' + shortForms[first];
  const not = part('negative', 'not', 'Частица', 'Ставим not сразу после ' + first + '. Сокращённая форма — ' + short + '.');
  return [heads[0], not, ...heads.slice(1)];
}

function sentence(ctx, index) {
  const question = index === 2;
  const subjectQuestion = question && ctx.question === 'subject';
  const word = question && ctx.question === 'special' ? ctx.word : '';
  const invert = question && !subjectQuestion;
  const negative = index === 1;
  const thing = ctx.subject === 4;
  const s = subjectQuestion && !thing ? 2 : ctx.subject;
  const actor = subjectQuestion
    ? part('subject', thing ? 'What' : 'Who', 'Подлежащее', 'Вопросительное слово само занимает место подлежащего. Порядок слов такой же, как в утверждении.')
    : part('subject', pronouns[s], 'Подлежащее', 'О ком или о чём говорится в предложении? От подлежащего зависит форма глагола.');
  const actorRu = subjectQuestion ? (thing ? 'что' : 'кто') : translations[s].toLowerCase();
  const build = { regular: regularClause, be: beClause, modal: modalClause }[ctx.kind];
  const { heads, tail, ru } = build(ctx, { s, negative, question, invert, word, actorRu, subjectQuestion });
  const sequence = invert
    ? [heads[0], actor, ...heads.slice(1)]
    : [actor, ...(negative ? negate(heads) : heads)];
  if (word) {
    sequence.unshift(part('wh', word, 'Вопрос. слово', ctx.hint));
  }
  const parts = [...sequence, ...tail].map((token, i) => {
    let text = token.word;
    if (i === 0) text = capitalize(text);
    else if (token.role === 'subject' && text !== 'I') text = text.toLowerCase();
    return { ...token, word: text };
  });
  const punctuation = question ? '?' : '.';
  return {
    title: ['Утверждение', 'Отрицание', 'Вопрос'][index],
    parts, punctuation,
    english: parts.map((token, i) => (i && !token.joinPrevious ? ' ' : '') + token.word).join('') + punctuation,
    russian: capitalize(ru) + punctuation,
  };
}

export function lesson(options) {
  const ctx = { subject: 3, example: 0, question: 'general', kind: 'regular', modal: 'can', ...options };
  if (ctx.form !== 'Simple') ctx.kind = 'regular';
  if (ctx.time === 'Past') ctx.modal = 'could';
  if (ctx.time === 'Future') ctx.modal = 'able';
  ctx.sample = pickExample(ctx);
  const words = availableWords(ctx);
  if (!words.includes(ctx.word)) ctx.word = words[0];
  const guide = guideFor(ctx);
  ctx.hint = guide.hint?.replace(/<\/?b>/g, '');
  return {
    ...guide, words, word: ctx.word, subjectGroups: subjectGroups(ctx),
    rows: [0, 1, 2].map(index => sentence(ctx, index)),
  };
}
