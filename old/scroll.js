let lastScrollTop = 0;
const header = document.querySelector('.header-container');
let isHeaderVisible = true;

window.addEventListener('wheel', (e) => {
  if (e.deltaY > 0 && isHeaderVisible) {
    // Scrolling down
    header.style.transform = 'translateY(-100%)';
    isHeaderVisible = false;
  } else if (e.deltaY < 0 && !isHeaderVisible) {
    // Scrolling up
    header.style.transform = 'translateY(0)';
    isHeaderVisible = true;
  }
}, { passive: true });

// For touch devices
let touchStartY = 0;
window.addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener('touchmove', (e) => {
  const touchEndY = e.touches[0].clientY;
  const deltaY = touchStartY - touchEndY;
  
  if (deltaY > 50 && isHeaderVisible) {
    // Swiping up (scrolling down)
    header.style.transform = 'translateY(-100%)';
    isHeaderVisible = false;
  } else if (deltaY < -50 && !isHeaderVisible) {
    // Swiping down (scrolling up)
    header.style.transform = 'translateY(0)';
    isHeaderVisible = true;
  }
}, { passive: true });
