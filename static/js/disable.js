'use strict';

exports.postAceInit = () => {
  const hideDeleteControls = () => {
    const $controls = $(
        '#delete-pad, #delete-pad-with-token, #delete-pad-token-submit, #delete-pad-token-input');
    $controls.prop('disabled', true);
    $controls.css({display: 'none'});
  };

  hideDeleteControls();
  const observer = new MutationObserver(hideDeleteControls);
  observer.observe(document.body, {childList: true, subtree: true});

  $('head').append(`
    <style>
      #delete-pad,
      #delete-pad-with-token,
      #delete-pad-token-submit,
      #delete-pad-token-input {
        display: none !important;
        pointer-events: none !important;
      }
    </style>
  `);
};
