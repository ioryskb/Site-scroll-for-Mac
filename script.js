const scrollStart = document.getElementById('scroll-start');
const scrollSpeedUp = document.getElementById('scroll-speed-increase');
const scrollSpeedDown = document.getElementById('scroll-speed-decrease');

let scrollSpeedText = document.getElementById('scroll-speed-text')
let scrollSpeed = 2; // Pixels to move per step (small numbers = smooth)
let isScrolling = false;
let scrollInterval = null;

// Helper function to keep the screen synced with the variable
function updateSpeedDisplay() {
  scrollSpeedText.textContent = `Scroll Speed: ${scrollSpeed}`;
}

// Run once on load so HTML matches JS right away
updateSpeedDisplay()

// Reusable function to stop scrolling from anywhere
function stopScrolling() {
  isScrolling = false;
  scrollStart.textContent = "Start Scrolling";
  clearInterval(scrollInterval)
}

function startScrolling() {
  

    //Start scrolling
    isScrolling = true;
    scrollStart.textContent = "Stop Scrolling";

    // Scroll every 15 milliseconds
    scrollInterval = setInterval(()=> {
      window.scrollBy(0, scrollSpeed);

      // Check if bottom of the page is reached
      const reachedBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (reachedBottom){
        stopScrolling();
      }
    }, 15);

};

      // Toggle signle function
    function toggleScrolling() {
      if (!isScrolling) {
        startScrolling();
      } else {
        stopScrolling();
      }
    }

    // Button click now just calls toggleScrolling()
    scrollStart.addEventListener('click', toggleScrolling);

    // Listen for the Backtick (`) key to start\stop scrolling
    document.addEventListener('keydown', (event) => {
      
      const tag = event.target.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || event.target.isContentEditable;
      if (isTyping) return;

      // Toggle scrolling on backtick (' ` ')
      if(event.key === '`'){
        event.preventDefault();
        toggleScrolling();
      }

      // Escape key to stop if currently scrolling
      if (event.key === 'Escape' && isScrolling) {
        stopScrolling();
      }
    })



scrollSpeedUp.addEventListener('click', ()=> {
  if(scrollSpeed < 10){
  scrollSpeed++;
  updateSpeedDisplay();
  }
})
scrollSpeedDown.addEventListener('click', ()=> {
  if(scrollSpeed > 1){
  scrollSpeed--;
  updateSpeedDisplay();
  }
  
})

