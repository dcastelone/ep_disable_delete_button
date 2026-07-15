'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const {handleMessage} = require('../server/hooks');

test('blocks only client PAD_DELETE collaboration messages', async () => {
  assert.equal(await handleMessage('handleMessage', {message: {type: 'COLLABROOM', data: {type: 'PAD_DELETE', token: 'secret'}}}), null);
  for (const message of [undefined, {}, {type: 'PAD_DELETE'}, {type: 'COLLABROOM'}, {type: 'COLLABROOM', data: {type: 'USER_CHANGES'}}]) {
    assert.equal(await handleMessage('handleMessage', {message}), undefined);
  }
});
