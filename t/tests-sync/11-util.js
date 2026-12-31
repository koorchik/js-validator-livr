const test = require('node:test');
const assert = require('node:assert/strict');
const LIVR = require('../../lib/LIVR');

test('util.isThenable accepts promises and objects with then() method', () => {
  const { isThenable } = LIVR.util;

  assert.equal(isThenable(Promise.resolve()), true);
  assert.equal(isThenable({ then() {} }), true);
  assert.equal(isThenable(Object.assign(() => {}, { then() {} })), true);

  for (const value of [undefined, null, '', 'REQUIRED', 0, {}, [], { then: 'value' }]) {
    assert.equal(isThenable(value), false);
  }
});

test('util.getFieldValue does not take inherited methods as values', () => {
  const { getFieldValue } = LIVR.util;
  const method = () => {};

  assert.equal(getFieldValue({ a: 1 }, 'a'), 1);
  assert.equal(getFieldValue({}, 'a'), undefined);
  assert.equal(getFieldValue({}, 'constructor'), undefined);
  assert.equal(getFieldValue({}, 'toString'), undefined);
  assert.equal(getFieldValue({ constructor: 'value' }, 'constructor'), 'value');
  assert.equal(getFieldValue({ toString: method }, 'toString'), method);
  assert.equal(getFieldValue(Object.create(null), 'toString'), undefined);
});

test('util.looksLikeNumber accepts only finite numbers', () => {
  const { looksLikeNumber } = LIVR.util;

  for (const value of [0, -1.5, '10', ' 5 ', '1e3', true]) {
    assert.equal(looksLikeNumber(value), true, `${value}`);
  }

  for (const value of ['abc', NaN, 'NaN', Infinity, 'Infinity', '-Infinity', '1e999']) {
    assert.equal(looksLikeNumber(value), false, `${value}`);
  }
});
