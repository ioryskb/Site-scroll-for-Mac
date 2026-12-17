const scrollStart = document.getElementById('scroll-start');
const scrollSpeedUp = document.getElementById('scroll-speed-increase');
const scrollSpeedDown = document.getElementById('scroll-speed-decrease');
const scrollSpeedText = document.getElementById('scroll-speed-text');

// Updates the popup button color, text, and speed badge
function updateUI(state) {
  if (!state) return;
  scrollSpeedText.textContent = `Speed: ${state.scrollSpeed}`;

  if (state.isScrolling) {
    scrollStart.textContent = 'Stop Scrolling';
    scrollStart.classList.add('active');
  } else {
    scrollStart.textContent = 'Start Scroll';
    scrollStart.classList.remove('active');
  }
}

// Helper to send a message to the current active tab
function sendCommand(action) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]?.id) return;
    chrome.tabs.sendMessage(tabs[0].id, { action }, (response) => {
      if (chrome.runtime.lastError) return; // Ignores restricted chrome:// pages
      updateUI(response);
    });
  });
}

// Sync popup UI with current page state as soon as popup opens
sendCommand('GET_STATE');

scrollStart.addEventListener('click', () => sendCommand('TOGGLE'));
scrollSpeedUp.addEventListener('click', () => sendCommand('SPEED_UP'));
scrollSpeedDown.addEventListener('click', () => sendCommand('SPEED_DOWN'));
