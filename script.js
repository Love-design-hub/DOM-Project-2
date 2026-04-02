// Wait for DOM to fully load
 document.addEventListener('DOMContentLoaded', function () {

    // Select Elements
    const colorBox = document.getElementById("color-box");
    const button = document.getElementById("change-color-btn");
    const colorCode = document.getElementById("color-code");


    // Function to generate a random color
    function getRandomColor() {
      return "#" + Math.floor(Math.random() * 16777215).toString(16);
    }

    // Add click event to the button
    button.addEventListener('click',  function() {
        const newColor = getRandomColor();
        colorBox.style.backgroundColor = newColor;
        colorCode.textContent = newColor; 

        console.log("Button clicked Color:", newColor); // helps debugging
    });
});