const scrollStart = document.getElementById('scroll-start');
// const scrollSpeedUp = document.getElementById('scroll-speed-increase');
// const scrollSpeedDown = document.getElementById('scroll-speed-decrease');
let scrollSpeed = 2; // Pixels to move per step (small numbers = smooth)
let isScrolling = false;
let scrollInterval = null;


scrollStart.addEventListener('click', ()=> {
  if(!isScrolling){
    //Start scrolling
    isScrolling = true;
    scrollStart.textContent = "Stop Scrolling";

    // Scroll every 15 milliseconds
    scrollInterval = setInterval(()=> {
      window.scrollBy(0, scrollSpeed);
    }, 15);

  } else {
    isScrolling = false;
    scrollStart.textContent = "Start Scroll";

    //Stop the repeating timer
  clearInterval(scrollInterval);
  }

  

});
