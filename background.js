chrome.commands.onCommand.addListener(function (command) {
  console.log('Console Copy: command received:', command);
  if (command === 'copy-console') {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      console.log('Console Copy: active tab:', tabs[0]?.url);
      if (tabs[0]) {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          func: function () {
            window.dispatchEvent(new Event('__console_copy_request'));
          },
          world: 'MAIN'
        }, function () {
          if (chrome.runtime.lastError) {
            console.error('Console Copy: script error:', chrome.runtime.lastError.message);
          }
        });
      }
    });
  }
});

console.log('Console Copy: background service worker loaded');
