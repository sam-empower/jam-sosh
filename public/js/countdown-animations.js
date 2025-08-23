document.addEventListener('DOMContentLoaded', function() {
  // Wait for a short time to ensure everything is loaded
  setTimeout(function() {
    // Get all countdown containers
    const firstContainer = document.querySelector('.countdown-first');
    const secondContainer = document.querySelector('.countdown-second');
    const thirdContainer = document.querySelector('.countdown-third');
    
    // Get all number elements
    const numberThree = document.querySelector('.countdown-three');
    const numberTwo = document.querySelector('.countdown-two');
    const numberOne = document.querySelector('.countdown-one');
    
    // Get all image containers
    const firstImageContainer = firstContainer.querySelector('.countdown-image-container');
    const secondImageContainer = secondContainer.querySelector('.countdown-image-container');
    const thirdImageContainer = thirdContainer.querySelector('.countdown-image-container');
    
    // Animation sequence timing
    const initialDelay = 500; // Initial delay before starting animations
    const wipeDelay = 800; // Duration of each wipe animation
    const numberDisplayTime = 500; // How long to display all numbers together
    
    // Initially hide the numbers but keep the structure visible
    numberThree.style.opacity = '0';
    numberTwo.style.opacity = '0';
    numberOne.style.opacity = '0';
    
    // Step 1: First container wipes down with number 3
    setTimeout(function() {
      firstContainer.classList.add('animate-wipe-down');
      numberThree.classList.add('animate-fade-in');
      
      // Step 2: Second container wipes up with number 2
      setTimeout(function() {
        secondContainer.classList.add('animate-wipe-up');
        numberTwo.classList.add('animate-fade-in');
        
        // Step 3: Third container wipes down with number 1
        setTimeout(function() {
          thirdContainer.classList.add('animate-wipe-down');
          numberOne.classList.add('animate-fade-in');
          
          // Step 4: Pause to display 3 2 1
          setTimeout(function() {
            // Step 5: Images wipe in with proper animations
            // First image wipes down
            firstImageContainer.style.opacity = '1';
            firstImageContainer.classList.add('animate-wipe-down');
            
            // Second image wipes up
            secondImageContainer.style.opacity = '1';
            secondImageContainer.classList.add('animate-wipe-up');
            
            // Third image wipes down
            thirdImageContainer.style.opacity = '1';
            thirdImageContainer.classList.add('animate-wipe-down');
            
            // Step 6: Numbers fade away
            numberThree.classList.remove('animate-fade-in');
            numberThree.classList.add('animate-fade-out');
            
            numberTwo.classList.remove('animate-fade-in');
            numberTwo.classList.add('animate-fade-out');
            
            numberOne.classList.remove('animate-fade-in');
            numberOne.classList.add('animate-fade-out');
          }, numberDisplayTime);
        }, wipeDelay);
      }, wipeDelay);
    }, initialDelay);
  }, 500);
});