const scrollStart = document.getElementById('scroll-start')
const scrollSpeedUp = document.getElementById('scroll-speed-increase')
const scrollSpeedDown = document.getElementById('scroll-speed-decrease')

let scrollSpeed = 1

scrollStart.addEventListener('click', ()=> {
  const verticalScroll = Math.round(window.scrollY);
  console.log(verticalScroll)

})
