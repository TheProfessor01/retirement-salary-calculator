"use strict";

/**
 * Converts a future salary to its present value after inflation.
 */
function calculatePresentValue(futureSalary, inflationPercent, yearsUntilRetirement) {
  const inflationRate = inflationPercent / 100;
  return futureSalary / Math.pow(1 + inflationRate, yearsUntilRetirement);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatPercentage(value, maximumFractionDigits = 1) {
  return new Intl.NumberFormat("en-US", {
    style: "percent",
    minimumFractionDigits: 0,
    maximumFractionDigits,
  }).format(value);
}

function initializeCalculator() {
  const currentYear = new Date().getFullYear();
  const form = document.querySelector("#calculator-form");
  const results = document.querySelector("#results");
  const retirementYearInput = document.querySelector("#retirement-year");
  const futureSalaryInput = document.querySelector("#future-salary");
  const inflationRateInput = document.querySelector("#inflation-rate");
  const resetButton = document.querySelector("#reset-button");
  let hasCalculated = false;

  document.querySelector("#current-year").textContent = currentYear;
  document.querySelectorAll(".current-year-text").forEach((element) => {
    element.textContent = currentYear;
  });
  retirementYearInput.min = currentYear + 1;
  retirementYearInput.value = currentYear + 30;

  const fields = {
    retirementYear: {
      input: retirementYearInput,
      error: document.querySelector("#retirement-year-error"),
    },
    futureSalary: {
      input: futureSalaryInput,
      error: document.querySelector("#future-salary-error"),
    },
    inflationRate: {
      input: inflationRateInput,
      error: document.querySelector("#inflation-rate-error"),
    },
  };

  function setError(fieldName, message) {
    const field = fields[fieldName];
    field.error.textContent = message;
    field.input.setAttribute("aria-invalid", String(Boolean(message)));
    field.input.closest(".field").classList.toggle("has-error", Boolean(message));
  }

  function validateInputs() {
    const retirementRaw = retirementYearInput.value.trim();
    const salaryRaw = futureSalaryInput.value.trim();
    const inflationRaw = inflationRateInput.value.trim();
    const retirementYear = Number(retirementRaw);
    const futureSalary = Number(salaryRaw);
    const inflationPercent = Number(inflationRaw);

    setError(
      "retirementYear",
      !retirementRaw
        ? "Please enter your retirement year."
        : !Number.isInteger(retirementYear)
          ? "Please enter a whole calendar year."
          : retirementYear <= currentYear
            ? `Choose a year later than ${currentYear}.`
            : "",
    );
    setError(
      "futureSalary",
      !salaryRaw
        ? "Please enter your desired annual salary."
        : futureSalary <= 0
          ? "Salary must be greater than zero."
          : "",
    );
    setError(
      "inflationRate",
      !inflationRaw
        ? "Please enter an inflation rate."
        : inflationPercent < 0
          ? "Inflation cannot be negative."
          : inflationPercent > 20
            ? "Use an inflation rate of 20% or less."
            : "",
    );

    const isValid = Object.values(fields).every(
      (field) => field.input.getAttribute("aria-invalid") !== "true",
    );

    return {
      isValid,
      retirementYear,
      futureSalary,
      inflationPercent,
    };
  }

  function updateResults(values) {
    const yearsUntilRetirement = values.retirementYear - currentYear;
    const presentValue = calculatePresentValue(
      values.futureSalary,
      values.inflationPercent,
      yearsUntilRetirement,
    );
    const reductionDollars = values.futureSalary - presentValue;
    const reductionRatio = reductionDollars / values.futureSalary;

    document.querySelector("#present-value").textContent = formatCurrency(presentValue);
    document.querySelector("#result-future-salary").textContent = formatCurrency(
      values.futureSalary,
    );
    document.querySelector("#result-years").textContent =
      `${yearsUntilRetirement} ${yearsUntilRetirement === 1 ? "year" : "years"}`;
    document.querySelector("#result-inflation").textContent =
      `${values.inflationPercent.toLocaleString("en-US", { maximumFractionDigits: 2 })}%`;
    document.querySelector("#reduction-dollars").textContent =
      formatCurrency(reductionDollars);
    document.querySelector("#reduction-percent").textContent =
      `${formatPercentage(reductionRatio)} less`;
    document.querySelector("#result-context").textContent =
      `The buying power of ${formatCurrency(values.futureSalary)} in ${values.retirementYear}, assuming steady inflation.`;

    results.hidden = false;
  }

  function calculateAndDisplay({ moveFocus = false } = {}) {
    const values = validateInputs();

    if (!values.isValid) {
      results.hidden = true;
      return false;
    }

    updateResults(values);
    hasCalculated = true;

    if (moveFocus) {
      results.setAttribute("tabindex", "-1");
      results.focus();
    }

    return true;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    calculateAndDisplay({ moveFocus: true });
  });

  form.addEventListener("input", () => {
    if (hasCalculated) {
      calculateAndDisplay();
    }
  });

  resetButton.addEventListener("click", () => {
    window.requestAnimationFrame(() => {
      retirementYearInput.value = currentYear + 30;
      inflationRateInput.value = "2.5";
      Object.keys(fields).forEach((fieldName) => setError(fieldName, ""));
      results.hidden = true;
      results.removeAttribute("tabindex");
      hasCalculated = false;
      retirementYearInput.focus();
    });
  });
}

if (typeof document !== "undefined") {
  initializeCalculator();
}
