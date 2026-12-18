// Variables
let scrollSpeed = 2;
let isScrolling = false;
let scrollInterval = null;

function stopScrolling() {
  isScrolling = false;
  clearInterval(scrollInterval);
}

function startScrolling() {
  if (isScrolling) return;
  isScrolling = true;

  // Scrolls every 15 miliseconds
  scrollInterval = setInterval(() => {
    window.scrollBy(0, scrollSpeed);

    const reachedBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    if (reachedBottom) {
      stopScrolling();
    }
  }, 15);
}

function toggleScrolling() {
  if (!isScrolling) {
    startScrolling();
  } else {
    stopScrolling();
  }
}

// Listen for button clicks sent from popup.js
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'TOGGLE') {
    toggleScrolling();
  } else if (message.action === 'SPEED_UP' && scrollSpeed < 10) {
    scrollSpeed++;
  } else if (message.action === 'SPEED_DOWN' && scrollSpeed > 1) {
    scrollSpeed--;
  }

  // Sending the updated status and speed back to the popup UI
  sendResponse({ isScrolling, scrollSpeed });
});

// Adding keyboard shortcuts directly on the webpage
document.addEventListener('keydown', (event) => {
  const tag = event.target.tagName;
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || event.target.isContentEditable;
  if (isTyping) return;

  if (event.key === '`') {
    event.preventDefault();
    toggleScrolling();
  }

  if (event.key === 'Escape' && isScrolling) {
    stopScrolling();
  }
});
