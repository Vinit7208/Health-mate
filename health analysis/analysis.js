// --------- Restore Data on Page Load ---------
document.addEventListener("DOMContentLoaded", () => {
  const savedData = JSON.parse(localStorage.getItem("healthData"));

  if (savedData) {
    // Restore results
    document.getElementById("results").innerHTML = `
      <div class="result-card"><h3>BMI</h3><div class="value">${savedData.bmi}</div><div class="status">${savedData.bmiStatus || ""}</div></div>
      <div class="result-card"><h3>BMR</h3><div class="value">${savedData.bmr}</div><div class="status">calories/day</div></div>
      <div class="result-card"><h3>TDEE</h3><div class="value">${savedData.tdee}</div><div class="status">calories/day</div></div>
      <div class="result-card"><h3>Heart Risk</h3><div class="risk-tag">${savedData.heartRisk}</div></div>
      <div class="result-card"><h3>Diabetes Risk</h3><div class="risk-tag">${savedData.diabetesRisk}</div></div>
      <div class="result-card"><h3>Obesity Risk</h3><div class="risk-tag">${savedData.obesityRisk}</div></div>
    `;

    // Restore inputs
    document.getElementById("age").value = savedData.age || "";
    document.getElementById("sex").value = savedData.sex || "Male";
    document.getElementById("height").value = savedData.height || "";
    document.getElementById("weight").value = savedData.weight || "";
    document.getElementById("systolic").value = savedData.systolic || "";
    document.getElementById("diastolic").value = savedData.diastolic || "";
    document.getElementById("cholesterol").value = savedData.cholesterol || "";
    document.getElementById("sugar").value = savedData.sugar || "";
    document.getElementById("activity").value = savedData.activity || "Sedentary";
    document.getElementById("sleep").value = savedData.sleep || "";
    document.getElementById("alcohol").value = savedData.alcohol || "None";
    document.getElementById("smoker").checked = savedData.smoker || false;
    document.getElementById("waist").value = savedData.waist || "";
    document.getElementById("hip").value = savedData.hip || "";
  }
});

// --------- Analyze Button Click ---------
document.getElementById("analyzeBtn").addEventListener("click", function () {
  // Collect inputs
  const age = parseInt(document.getElementById("age").value);
  const sex = document.getElementById("sex").value;
  const height = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);
  const systolic = parseFloat(document.getElementById("systolic").value);
  const diastolic = parseFloat(document.getElementById("diastolic").value);
  const cholesterol = parseFloat(document.getElementById("cholesterol").value);
  const sugar = parseFloat(document.getElementById("sugar").value);

  const activity = document.getElementById("activity").value;
  const sleep = parseFloat(document.getElementById("sleep").value);
  const alcohol = document.getElementById("alcohol").value;
  const smoker = document.getElementById("smoker").checked;

  const waist = parseFloat(document.getElementById("waist").value);
  const hip = parseFloat(document.getElementById("hip").value);

  // ---------- CALCULATIONS ----------
  const bmi = (weight / Math.pow(height / 100, 2)).toFixed(1);
  let bmiStatus = "Normal";
  if (bmi < 18.5) bmiStatus = "Underweight";
  else if (bmi < 25) bmiStatus = "Normal";
  else if (bmi < 30) bmiStatus = "Overweight";
  else bmiStatus = "Obese";

  let bmr;
  if (sex === "Male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }
  bmr = Math.round(bmr);

  let multiplier = 1.2;
  if (activity === "Moderate Activity") multiplier = 1.55;
  if (activity === "High Activity") multiplier = 1.725;
  const tdee = Math.round(bmr * multiplier);

  let heartRisk = "Low Risk";
  if (systolic > 140 || diastolic > 90 || cholesterol > 240)
    heartRisk = "High Risk";
  else if (systolic > 130 || diastolic > 85 || cholesterol > 200)
    heartRisk = "Medium Risk";

  let diabetesRisk = "Low Risk";
  if (sugar > 126 || smoker || alcohol === "Heavy") diabetesRisk = "High Risk";
  else if (sugar > 100) diabetesRisk = "Medium Risk";

  let obesityRisk = "Low Risk";
  if (bmi >= 30 || waist / hip > 0.9) obesityRisk = "High Risk";
  else if (bmi >= 25) obesityRisk = "Medium Risk";

  // ---------- SHOW RESULTS ----------
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = `
    <div class="result-card"><h3>BMI</h3><div class="value">${bmi}</div><div class="status">${bmiStatus}</div></div>
    <div class="result-card"><h3>BMR</h3><div class="value">${bmr}</div><div class="status">calories/day</div></div>
    <div class="result-card"><h3>TDEE</h3><div class="value">${tdee}</div><div class="status">calories/day</div></div>
    <div class="result-card"><h3>Heart Risk</h3><div class="risk-tag">${heartRisk}</div></div>
    <div class="result-card"><h3>Diabetes Risk</h3><div class="risk-tag">${diabetesRisk}</div></div>
    <div class="result-card"><h3>Obesity Risk</h3><div class="risk-tag">${obesityRisk}</div></div>
  `;

  // ---------- SAVE TO LOCALSTORAGE ----------
  const healthData = {
    age, sex, height, weight, systolic, diastolic, cholesterol, sugar,
    activity, sleep, alcohol, smoker, waist, hip,
    bmi, bmiStatus, bmr, tdee, heartRisk, diabetesRisk, obesityRisk
  };

  localStorage.setItem("healthData", JSON.stringify(healthData));
});
