import test from 'node:test';
import assert from 'node:assert/strict';
import { forms, lesson, pronouns, times } from './web/grammar.js';

const view = options => lesson({ time: 'Present', form: 'Simple', ...options });
const rows = options => view(options).rows.map(row => row.english);
const ask = (options, word) => rows({
  ...options, question: word ? 'special' : 'subject', word,
})[2];

test('Рамки показывают согласование глагола с подлежащим', () => {
  const groups = options => view(options).subjectGroups.map(({ label, subjects }) =>
    [label, subjects.map(s => pronouns[s]).join(' ')]);
  assert.deepEqual(groups({}), [['V₁ + s/es · does', 'He She It'], ['V₁ · do', 'I You We They']]);
  for (const options of [{ kind: 'be' }, { form: 'Continuous' }]) {
    assert.deepEqual(groups(options), [['is', 'He She It'], ['am', 'I'], ['are', 'You We They']]);
    assert.deepEqual(groups({ ...options, time: 'Past' }), [['was', 'He She It I'], ['were', 'You We They']]);
  }
  assert.deepEqual(groups({ form: 'Perfect' }), [['has', 'He She It'], ['have', 'I You We They']]);
  assert.deepEqual(groups({ form: 'Perfect Continuous' }), [['has been', 'He She It'], ['have been', 'I You We They']]);
  assert.deepEqual(groups({ time: 'Past' }), [['V₂ · did', 'He She It I You We They']]);
  for (const modal of ['can', 'must', 'should']) {
    assert.deepEqual(groups({ kind: 'modal', modal }), [[modal, 'He She It I You We They']]);
  }
});

test('Порядок местоимений постоянный, подписи совпадают с глаголами в вопросе', () => {
  for (const time of Object.keys(times)) for (const form of forms) {
    for (const kind of form === 'Simple' ? ['regular', 'be', 'modal'] : ['regular']) {
      const groups = view({ time, form, kind }).subjectGroups;
      const order = groups.flatMap(group => group.subjects.map(s => pronouns[s]));
      assert.equal(order.join(' '), 'He She It I You We They');
      for (const group of groups) for (const subject of group.subjects) {
        const { rows } = view({ time, form, kind, subject });
        const verbs = rows[2].parts.filter(p => ['aux', 'modal', 'link'].includes(p.role));
        assert.equal(verbs.map(p => p.word).join(' ').toLowerCase(), group.label.split(' · ').at(-1));
      }
    }
  }
});

test('Обычный глагол, связка и модальный глагол образуют вопрос по-разному', () => {
  assert.deepEqual(rows({ subject: 0 }), ['I play tennis.', 'I do not play tennis.', 'Do I play tennis?']);
  assert.deepEqual(rows({ subject: 0, kind: 'be' }), ['I am a teacher.', 'I am not a teacher.', 'Am I a teacher?']);
  assert.deepEqual(rows({ subject: 0, kind: 'modal' }), ['I can swim.', 'I cannot swim.', 'Can I swim?']);
});

test('В схеме can и not разделены, в тексте cannot пишется слитно', () => {
  for (const subject of pronouns.keys()) {
    for (let example = 0; example < 4; example++) {
      const { rows } = view({ kind: 'modal', subject, example });
      const { parts, english } = rows[1];
      assert.deepEqual(parts.slice(1, 3).map(p => [p.word, p.role]), [['can', 'modal'], ['not', 'negative']]);
      assert.equal(english, rows[0].english.replace(' can ', ' cannot '));
    }
  }
  assert.equal(rows({ kind: 'modal', modal: 'must' })[1], 'She must not swim.');
  assert.equal(rows({ kind: 'modal', modal: 'should' })[1], 'She should not swim.');
  assert.equal(rows({ kind: 'modal', time: 'Past' })[1], 'She could not swim.');
});

test('Вопросительное слово заменяет только нужный блок', () => {
  assert.equal(ask({}, 'When'), 'When does she play tennis?');
  assert.equal(ask({}, 'What'), 'What does she play?');
  assert.equal(ask({ subject: 6 }), 'Who plays tennis?');
  assert.equal(ask({ subject: 0, time: 'Past', example: 1 }), 'Who drank coffee?');
  assert.equal(ask({ time: 'Past', example: 1 }, 'What'), 'What did she drink?');
  assert.equal(ask({ subject: 6, form: 'Continuous' }), 'Who is playing tennis?');
  assert.equal(ask({ subject: 0, form: 'Continuous' }, 'What'), 'What am I playing?');
  assert.equal(ask({ form: 'Perfect Continuous' }, 'How long'), 'How long has she been waiting?');
});

test('To be согласуется с подлежащим и образует вопросы без do', () => {
  const be = { kind: 'be', subject: 6, time: 'Past' };
  assert.deepEqual(rows(be), ['They were teachers.', 'They were not teachers.', 'Were they teachers?']);
  assert.equal(ask(be), 'Who was a teacher?');
  assert.equal(ask({ ...be, example: 1 }, 'Where'), 'Where were they?');
  assert.equal(ask({ ...be, time: 'Future', example: 1 }, 'Where'), 'Where will they be?');
});

test('Модальные глаголы и возможность в будущем', () => {
  const modal = { kind: 'modal' };
  assert.equal(ask(modal), 'Who can swim?');
  assert.equal(ask(modal, 'Where'), 'Where can she swim?');
  assert.equal(ask({ ...modal, modal: 'should', example: 1 }, 'What'), 'What should she play?');
  assert.equal(view({ ...modal, modal: 'must' }).rows[1].russian, 'Ей нельзя плавать.');
  assert.equal(rows({ ...modal, time: 'Past' })[2], 'Could she swim?');
  assert.equal(rows({ ...modal, time: 'Future' })[2], 'Will she be able to swim?');
});

test('Все переключатели сохраняют три схемы и меняют только нужную строку', () => {
  for (const time of Object.keys(times)) for (const form of forms) {
    const kinds = form === 'Simple' ? ['regular', 'be', 'modal'] : ['regular'];
    for (const kind of kinds) for (const subject of pronouns.keys()) {
      for (let example = 0; example < 7; example++) {
        const options = { time, form, kind, subject, example };
        const original = view(options);
        for (const word of [null, ...original.words]) {
          const result = view({ ...options, question: word ? 'special' : 'subject', word });
          assert.equal(result.rows.length, 3);
          assert.deepEqual(result.rows.slice(0, 2), original.rows.slice(0, 2));
          const question = result.rows[2];
          assert.equal(question.parts[0].role, word ? 'wh' : 'subject');
          assert.equal(question.parts.filter(p => p.role === 'subject').length, 1);
          for (const row of result.rows) {
            assert.doesNotMatch(row.english + row.russian, /undefined|null|will can|do can|does can/i);
            assert.ok(row.parts.every(p => p.word && p.info && p.label));
            const words = row.parts.map(p => p.word).join(' ');
            assert.equal(words.replace(' can not ', ' cannot ') + row.punctuation, row.english);
          }
        }
      }
    }
  }
});
