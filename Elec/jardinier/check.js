const assert = require('node:assert/strict');
const tests = require('./tests.json');
const reference = require('./reference.js');
for (const test of tests) {
  assert.deepStrictEqual(reference[test.fonction](...test.args), test.attendu, `${test.fonction}: ${JSON.stringify(test.args)}`);
}
console.log(`${tests.length} tests OK`);
