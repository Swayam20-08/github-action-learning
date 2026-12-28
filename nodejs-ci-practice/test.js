const test = require('node:test');
const assert = require('node:assert');
const add = require('./index');

test('adds two numbers correctly', () => {
    assert.strictEqual(add(5, 3), 8);
});

test('adds negative numbers correctly', () => {
    assert.strictEqual(add(-2, -3), -5);
});