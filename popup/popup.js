/* GitHub Ref Expander — popup script. */
(function () {
  'use strict';

  const api = typeof browser !== 'undefined' ? browser : chrome;
  const AUTO_EXPAND_STORAGE_KEY = 'autoExpandEnabled';
  const OUTPUT_FORMAT_STORAGE_KEY = 'outputFormat';

  const toggle = document.getElementById('auto-expand-toggle');
  const outputFormatInputs = document.querySelectorAll('input[name="output-format"]');
  const readmeLink = document.getElementById('readme-link');

  if (readmeLink && api.runtime && api.runtime.getURL) {
    readmeLink.href = api.runtime.getURL('README.md');
  }

  Promise.resolve(api.storage.sync.get({
    [AUTO_EXPAND_STORAGE_KEY]: true,
    [OUTPUT_FORMAT_STORAGE_KEY]: 'markdown',
  }))
    .then((result) => {
      toggle.checked = result[AUTO_EXPAND_STORAGE_KEY];
      const selectedValue = result[OUTPUT_FORMAT_STORAGE_KEY] === 'url' ? 'url' : 'markdown';
      outputFormatInputs.forEach((input) => {
        input.checked = input.value === selectedValue;
      });
    })
    .catch(() => {
      toggle.checked = true;
      document.querySelector('input[name="output-format"][value="markdown"]').checked = true;
    });

  toggle.addEventListener('change', () => {
    Promise.resolve(
      api.storage.sync.set({ [AUTO_EXPAND_STORAGE_KEY]: toggle.checked })
    ).catch(() => {});
  });

  outputFormatInputs.forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      Promise.resolve(
        api.storage.sync.set({ [OUTPUT_FORMAT_STORAGE_KEY]: input.value })
      ).catch(() => {});
    });
  });
})();
