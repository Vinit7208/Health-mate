document.addEventListener("DOMContentLoaded", () => {
  const savedData = JSON.parse(localStorage.getItem("healthData"));

  if (savedData) {
    // ---- Health Metrics ----
    const metrics = document.querySelectorAll(".metrics .metric p:first-child");
    if (metrics.length >= 3) {
      metrics[0].textContent = savedData.bmi || "--";
      metrics[1].textContent = savedData.bmr || "--";
      metrics[2].textContent = savedData.tdee || "--";
    }

    // ---- Risks ----
    const risks = document.querySelectorAll(".risks .risk span");
    if (risks.length >= 3) {
      risks[0].textContent = savedData.heartRisk || "N/A";
      risks[1].textContent = savedData.diabetesRisk || "N/A";
      risks[2].textContent = savedData.obesityRisk || "N/A";
    }
  }
});
