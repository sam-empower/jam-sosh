document.addEventListener('DOMContentLoaded', function() {
  // Get references to the star elements
  const largeStars = document.querySelectorAll('.star-large');
  const smallStars = document.querySelectorAll('.star-small');
  
  // Add scroll event listener
  window.addEventListener('scroll', function() {
    // Calculate how far down the page the user has scrolled
    const scrollPosition = window.scrollY;
    
    // Apply rotation based on scroll position
    largeStars.forEach(star => {
      star.style.transform = `rotate(${scrollPosition / 5}deg)`;
    });
    
    smallStars.forEach(star => {
      star.style.transform = `rotate(${-scrollPosition / 3}deg)`;
    });
  });
});