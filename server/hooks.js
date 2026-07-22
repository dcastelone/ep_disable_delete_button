'use strict';

/**
 * Drop any client-originated PAD_DELETE messages to ensure pads cannot be deleted via the UI,
 * including the recovery-token "Delete with token" flow.
 * Returning `null` makes Etherpad discard the message (see PadMessageHandler).
 */
exports.handleMessage = async (hookName, context) => {
  const {message} = context;

  if (message && message.type === 'COLLABROOM' && message.data &&
      message.data.type === 'PAD_DELETE') {
    return null; // Block token and tokenless UI deletion requests.
  }

  // Anything else should proceed untouched.
  return undefined;
};
