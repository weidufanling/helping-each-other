// SPDX-License-Identifier: MIT
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const page = readFileSync(join(__dirname, '..', 'index.html'), 'utf8');
const script = page.match(/<script id="review-logic">([\s\S]*?)<\/script>/);
assert.ok(script, 'The offline tool must include the review formatter');
const makeReview = vm.runInNewContext(script[1] + '\nmakeReview');
const complete = {topic:'Access', location:' Guide, p. 4 ', finding:'First line\r\nSecond line'};
test('requires the location and the finding', () => {
  assert.equal(makeReview({}).missing, 'topic');
  assert.equal(makeReview({topic:'Access',location:' '}).missing, 'location');
  assert.equal(makeReview({topic:'Access',location:'p. 1'}).missing, 'finding');
});
test('preserves wording and breaks, normalises surrounding space and records open fields', () => {
  const report = makeReview(complete).text;
  assert.ok(report.includes('Page or heading\nGuide, p. 4'));
  assert.ok(report.includes('First line\nSecond line'));
  assert.ok(report.includes('(left open)'));
  assert.ok(report.includes('Please ask before naming me'));
});
test('preserves a proposed source and credit preference as text', () => {
  const report = makeReview({...complete,suggestion:'Use <a picture>',credit:'Leave me unnamed'}).text;
  assert.ok(report.includes('Use <a picture>'));
  assert.ok(report.includes('Credit preference\nLeave me unnamed'));
});

test('a failed preview focuses the missing field, and edits hide the stale result', () => {
  const elements = new Map();
  const document = {getElementById(id) {
    if (!elements.has(id)) elements.set(id, {value:'', hidden:false, textContent:'',
      addEventListener(name, handler) { this[name] = handler; },
      focus() { document.active = id; }
    });
    return elements.get(id);
  }};
  const ui = page.match(/<script>([\s\S]*?)<\/script>/);
  vm.runInNewContext(script[1] + '\n' + ui[1], {document});
  const el = id => document.getElementById(id);
  el('build').click();
  assert.equal(document.active, 'topic');
  Object.assign(el('topic'), {value:'Access'});
  Object.assign(el('location'), {value:'p. 2'});
  Object.assign(el('finding'), {value:'Try a paper card.'});
  el('build').click();
  assert.equal(el('result').hidden, false);
  assert.ok(el('preview').textContent.includes('Try a paper card.'));
  el('finding').value = 'Ask about a paper card.';
  el('finding').input();
  assert.equal(el('result').hidden, true);
  assert.equal(el('preview').textContent, '');
  el('build').click();
  assert.ok(el('preview').textContent.includes('Ask about a paper card.'));
});
