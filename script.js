

// hämtar input från fältet displayInput

const displayInput = document.getElementById("displayInput");

// hämtar input beroende på knappval 0-9 och lägger i displayInput

const appendToDisplay = (currentValue) => {
  displayInput.value += currentValue;
};

// // hämtar input beroende på knappval / * - + och lägger i displayInput

const appendOperation = (operator) => {
  displayInput.value += operator;
};

// clearar displayen

const clearDisplay = (currentValue) => {
  displayInput.value = "";
};

// funktionen calculate för knappen = , som utför 
const result = document.getElementsByClassName("buttonResult")[0]

result.addEventListener("click", () => {
    const calculate = displayInput.value
    try {
        const calcResult = eval(calculate)
        displayInput.value = calcResult
        if (calcResult.toString().length >= 10) {
            displayInput.value = "Max 10 tecken!"
        }
    } catch (error) {
        displayInput.value = "OBS!använd endast siffror"
    }
})




