// Get the button and output elements
const button = document.getElementById('clickBtn');
const output = document.getElementById('output');

let clickCount = 0;

// Add event listener to the button
button.addEventListener('click', function() {
    clickCount++;
    output.textContent = `Button clicked ${clickCount} time${clickCount !== 1 ? 's' : ''}!`;
});
