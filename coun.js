const increaseButtonE1 = document.querySelector(".counter_button--increase");
const decreaseButtonE1 = document.querySelector(".counter_button--decrease");
const resetButtonE1 = document.querySelector(".counter_reset-button");
const counterValueE1 = document.querySelector(".counter_value");

//  Reusable function
function updateCounter(change) {
    let currentValue = +counterValueE1.textContent;
    let newValue = currentValue + change;

    if (newValue < 0) {
        newValue = 0;
    }

    counterValueE1.textContent = newValue;
}

//  Increase button
increaseButtonE1.addEventListener("click", function () {
    updateCounter(1);
});

//  Decrease button
decreaseButtonE1.addEventListener("click", function () {
    updateCounter(-1);
});

// Reset button
resetButtonE1.addEventListener("click", function () {
    counterValueE1.textContent = 0;
});

// Keyboard controls
document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowUp") {
        updateCounter(1);
    }

    if (e.key === "ArrowDown") {
        updateCounter(-1);
    }
});