// Navbar color change on scroll
window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// BMI Calculator
const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const result = document.getElementById("bmi-result");
const calcBtn = document.getElementById("calcBtn");

// Load previous BMI result from localStorage
window.addEventListener("load", function () {
  const savedBMI = localStorage.getItem("bmiValue");
  const savedCategory = localStorage.getItem("bmiCategory");

  if (savedBMI && savedCategory) {
    result.textContent = `Your BMI is ${savedBMI} (${savedCategory})`;
  }
});

calcBtn.addEventListener("click", function () {
  const height = parseFloat(heightInput.value);
  const weight = parseFloat(weightInput.value);

  if (height > 0 && weight > 0) {
    const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
    let category = "";

    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 24.9) category = "Normal weight";
    else if (bmi < 29.9) category = "Overweight";
    else category = "Obese";

    result.textContent = `Your BMI is ${bmi} (${category})`;

    // Save to localStorage so it stays after reload
    localStorage.setItem("bmiValue", bmi);
    localStorage.setItem("bmiCategory", category);
  } else {
    result.textContent = "Please enter valid height and weight.";
  }
});

// ===== WhatsApp Join Button Feature =====
const joinButtons = document.querySelectorAll(".plan .btn");

// Replace this with your real WhatsApp number (with country code)
const whatsappNumber = "919999999999"; // Example: +91 99999 99999 -> 919999999999

joinButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    const plan = button.parentElement.querySelector("h3").textContent;
    const message = `Hello, I am interested in the *${plan}* membership plan at Advanced Fitness Gym. Please share more details.`;

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappLink, "_blank");
  });
});
