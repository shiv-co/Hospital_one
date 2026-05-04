document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("runTestsBtn");
  const results = document.getElementById("results");

  const labels = {
    adminSignup: "Admin Signup",
    adminLogin: "Admin Login",
    patientSignup: "Patient Signup",
    patientLogin: "Patient Login",
    getServices: "Get Services",
    createAppointment: "Create Appointment",
    getAppointments: "Get Appointments",
    getMedicalHistory: "Get Medical History",
    uploadMedicalReport: "Upload Medical Report",
    unexpectedFailure: "Unexpected Failure",
  };

  const renderResult = (key, value) => {
    const item = document.createElement("li");
    const statusClass = value.passed ? "passed" : "failed";
    const icon = value.passed ? "PASS" : "FAIL";

    item.innerHTML =
      "<span>" +
      (labels[key] || key) +
      "</span><span class=\"" +
      statusClass +
      "\">" +
      icon +
      " " +
      (value.details || value.statusCode || "") +
      "</span>";

    results.appendChild(item);
  };

  button.addEventListener("click", async () => {
    button.disabled = true;
    button.textContent = "Running...";
    results.innerHTML = "";

    try {
      const response = await fetch("/api/test/run");
      const payload = await response.json();
      Object.entries(payload.results || {}).forEach(([key, value]) => renderResult(key, value));
    } catch (error) {
      renderResult("Dashboard Error", { passed: false, details: error.message });
    } finally {
      button.disabled = false;
      button.textContent = "Run All API Tests";
    }
  });
});
