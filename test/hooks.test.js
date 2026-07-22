'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const {handleMessage} = require('../server/hooks');

test('blocks only client PAD_DELETE collaboration messages', async () => {
  const deleteMessage = {type: 'COLLABROOM', data: {type: 'PAD_DELETE', token: 'secret'}};
  assert.equal(await handleMessage('handleMessage', {message: deleteMessage}), null);
  const allowedMessages = [
    undefined,
    {},
    {type: 'PAD_DELETE'},
    {type: 'COLLABROOM'},
    {type: 'COLLABROOM', data: {type: 'USER_CHANGES'}},
  ];
  for (const message of allowedMessages) {
    assert.equal(await handleMessage('handleMessage', {message}), undefined);
  }
});
