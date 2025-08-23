document.addEventListener('DOMContentLoaded', function() {
  // Add a small delay before starting animations to ensure everything is loaded
  setTimeout(function() {
    // Get all elements with entrance animations
    const animatedElements = document.querySelectorAll('.animate-entrance');
    
    // Add a class to trigger animations
    animatedElements.forEach(function(element) {
      // Add active class to make elements visible and start animations
      element.classList.add('animate-active');
    });
    
    // Optional: Add scroll-based animations for elements below the fold
    const handleScrollAnimations = function() {
      const scrollAnimElements = document.querySelectorAll('.scroll-animate-entrance');
      
      scrollAnimElements.forEach(function(element) {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150; // How many pixels from the viewport edge to start the animation
        
        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add('animate-active');
        }
      });
    };
    
    // Listen for scroll events
    window.addEventListener('scroll', handleScrollAnimations);
    
    // Run once to check for elements already in view
    handleScrollAnimations();
  }, 100); // Small delay to ensure DOM is fully ready
});