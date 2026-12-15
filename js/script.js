// J5: Function 1 - Takes parameters and returns a calculated value
function calculateHumanAge(year, petType) {
  if (year === 1) {
    return 15;
  } else if (year === 2) {
    return 15 + 9;
  } else {
    // J3: Conditional changing calculation based on <select> choice
    let yearlyRate = 4;
    if (petType === "dog") {
      yearlyRate = 5;
    }
    // J2: Uses at least two arithmetic operators (+, -, *)
    return 24 + (year - 2) * yearlyRate;
  }
}

// J5: Function 2 - Displays an error message on the page without alert()
function displayError(message, resultsContainer, ageInput) {
  resultsContainer.textContent = "";
  // D3: Style change made through classList
  ageInput.classList.add("input-error");

  const errorParagraph = document.createElement("p");
  errorParagraph.classList.add("error-text");
  errorParagraph.textContent = message;
  resultsContainer.appendChild(errorParagraph);
}

// J5: Function 3 - Event handler that validates input and builds the output list
function handleCalculate() {
  // D1: Reads fields with getElementById()
  const ageInput = document.getElementById("pet-age");
  const petTypeSelect = document.getElementById("pet-type");
  const resultsArea = document.getElementById("results-area");

  // J2: Reads .value and converts numeric field with Number()
  const rawValue = ageInput.value.trim();
  const petAge = Number(rawValue);
  const petType = petTypeSelect.value;

  // J3: Rejects empty, negative, zero, decimal, or NaN input
  if (rawValue === "" || Number.isNaN(petAge) || petAge <= 0 || !Number.isInteger(petAge)) {
    displayError("Please enter a valid whole number of years (1 or higher).", resultsArea, ageInput);
    return;
  }
  // J3: Rejects empty, negative, zero, over 30, decimal, or NaN input
  if (rawValue === "" || Number.isNaN(petAge) || petAge <= 0 || petAge > 30 || !Number.isInteger(petAge)) {
    displayError("Please enter a valid whole number of years between 1 and 30.", resultsArea, ageInput);
    return;
  }
  // Clear previous error styling and results
  ageInput.classList.remove("input-error");
  resultsArea.textContent = "";

  // J3: Second conditional changing message based on <select> choice
  let petLabel = "cat";
  if (petType === "dog") {
    petLabel = "dog";
  }

  // D2: Builds results with createElement(), textContent, and appendChild()
  const summaryHeading = document.createElement("p");
  summaryHeading.classList.add("result-summary");
  summaryHeading.textContent = "Year-by-year human age equivalent for your " + petLabel + ":";
  resultsArea.appendChild(summaryHeading);

  const ageList = document.createElement("ul");

  // J4: Loop that builds the list items for each year
  for (let currentYear = 1; currentYear <= petAge; currentYear++) {
    const humanYears = calculateHumanAge(currentYear, petType);
    const listItem = document.createElement("li");
    listItem.textContent = "Age " + currentYear + ": " + humanYears + " human years";
    ageList.appendChild(listItem);
  }

  resultsArea.appendChild(ageList);
}

// D1: Attaches click event listener to the Calculate button
const calculateButton = document.getElementById("calc-btn");
calculateButton.addEventListener("click", handleCalculate);
