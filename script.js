// Get the elements
const box = document.getElementById('colorBox');
const button = document.getElementById('changeBtn');
const countDisplay = document.getElementById('count');

// Track how many times the color changes
let count = 0;

// Function to change the color of the box
function changeColor() {
  // Generate a random hex color 
  const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);

  // Apply the new color to the box
  box.style.backgroundColor = randomColor;

  // Increase and display the count
  count++;
  countDisplay.textContent = count;

  // Optional: add a little animation when color changes
  box.style.transform = 'scale(1.05)';
  setTimeout(() => {
    box.style.transform = 'scale(1)';
  }, 200);
}

// Connect the button to the function
button.addEventListener('click', changeColor);
