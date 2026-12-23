// =====================================================
// Student Mental Health Prediction System - frontend logic
// =====================================================

// Your FastAPI prediction endpoint
const API_URL = "https://student-mental-health-prediction-1-o7xs.onrender.com";

// The gauge needs to know your model's score range to draw the arc.
// I don't know your model's target scale, so CHANGE THESE to match it.
// (The big number shown is always the raw value your API returns.)
const SCORE_MIN = 0;
const SCORE_MAX = 10;

// If your API returns an object, we look for the score under these keys first.
// Add your own key name here if it is different.
const SCORE_KEYS = ["predicted_mental_health_score", "prediction", "predicted_score"];

const form = document.getElementById("form");
const loading = document.getElementById("loading");
const formError = document.getElementById("form-error");
const submitBtn = document.getElementById("submit-btn");
const resultsSection = document.getElementById("results");

// ---------- Show live values next to the sliders ----------
document.querySelectorAll('input[type="range"]').forEach((slider) => {
  slider.addEventListener("input", () => {
    document.querySelector(`.val[data-for="${slider.name}"]`).textContent = slider.value;
  });
});

// ---------- Validation: returns true if every field is OK ----------
function validate() {
  let ok = true;
  form.querySelectorAll("input:not([type=range]), select").forEach((field) => {
    const label = field.closest("label");
    const msg = label.querySelector(".err");
    let error = "";
    const value = field.value.trim();

    if (value === "") {
      error = "This field is required.";
    } else if (field.type === "number") {
      const n = Number(value);
      if (Number.isNaN(n)) error = "Enter a valid number.";
      else if (field.min !== "" && n < Number(field.min)) error = `Must be at least ${field.min}.`;
      else if (field.max !== "" && n > Number(field.max)) error = `Must be at most ${field.max}.`;
      else if (field.step === "1" && !Number.isInteger(n)) error = "Enter a whole number.";
    }
    msg.textContent = error;
    label.classList.toggle("invalid", error !== "");
    if (error) ok = false;
  });
  return ok;
}

// ---------- Build the JSON body. Keys match the Pydantic model exactly ----------
function buildPayload() {
  const d = new FormData(form);
  return {
    Age: parseInt(d.get("Age"), 10),
    Gender: d.get("Gender"),
    Country: d.get("Country").trim(),
    Academic_Level: d.get("Academic_Level"),
    Most_Used_Platform: d.get("Most_Used_Platform"),
    Purpose_Of_Use: d.get("Purpose_Of_Use"),
    Avg_Daily_Usage_Hours: parseFloat(d.get("Avg_Daily_Usage_Hours")),
    Daily_Unlocks: parseInt(d.get("Daily_Unlocks"), 10),
    Study_Hours: parseFloat(d.get("Study_Hours")),
    Physical_Activity_Hours: parseFloat(d.get("Physical_Activity_Hours")),
    Sleep_Hours_Per_Night: parseFloat(d.get("Sleep_Hours_Per_Night")),
    Stress_Level: d.get("Stress_Level"),
  };
}

// ---------- Pull a numeric score out of whatever JSON the API returns ----------
function extractScore(data) {
  if (typeof data === "number") return data;
  if (Array.isArray(data)) return extractScore(data[0]);
  if (data && typeof data === "object") {
    for (const key of SCORE_KEYS) {
      if (typeof data[key] === "number") return data[key];
    }
    // Fallback: first numeric value in the object
    for (const v of Object.values(data)) {
      if (typeof v === "number") return v;
    }
  }
  return null;
}

// ---------- Turn FastAPI error responses into readable text ----------
function describeError(status, body) {
  if (status === 422 && body && Array.isArray(body.detail)) {
    // Validation errors from Pydantic: list each bad field
    return "The server rejected some inputs: " +
      body.detail.map((e) => `${(e.loc || []).slice(1).join(".")} (${e.msg})`).join("; ");
  }
  if (body && typeof body.detail === "string") return body.detail;
  return `The server returned an error (status ${status}).`;
}

function showError(message) {
  formError.textContent = message;
  formError.hidden = false;
}

// ---------- Submit: send data to FastAPI ----------
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formError.hidden = true;
  if (!validate()) {
    showError("Please fix the highlighted fields.");
    form.querySelector(".invalid")?.scrollIntoView({ block: "center" });
    return;
  }

  const payload = buildPayload();
  loading.hidden = false;
  submitBtn.disabled = true;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = await response.json().catch(() => null);

    if (!response.ok) {
      showError(describeError(response.status, body));
      return;
    }
    const score = extractScore(body);
    if (score === null) {
      showError("The API responded, but no numeric score was found. Check SCORE_KEYS in script.js. Response: " + JSON.stringify(body));
      return;
    }
    showResults(score, payload);
  } catch (err) {
    // fetch() itself failed: server off, wrong URL, or CORS blocked
    showError("Could not reach the API at " + API_URL + ". Make sure the FastAPI server is running and CORS is enabled.");
  } finally {
    loading.hidden = true;
    submitBtn.disabled = false;
  }
});

// ---------- Results dashboard ----------
function showResults(score, payload) {
  const shown = Number.isInteger(score) ? score : Math.round(score * 100) / 100;
  document.getElementById("score").textContent = shown;
  document.getElementById("scale-note").textContent = `Gauge drawn on a ${SCORE_MIN}–${SCORE_MAX} scale (set in script.js).`;

  resultsSection.hidden = false;
  document.getElementById("nav-results").hidden = false;

  // Gauge: fraction of the arc to fill (0–100 because pathLength = 100)
  const fraction = Math.min(1, Math.max(0, (score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)));
  const fill = document.getElementById("g-fill");
  fill.style.strokeDashoffset = 100;
  requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.strokeDashoffset = 100 - fraction * 100; }));

  // Bar chart of the daily hours the student entered (out of 24 h)
  const rows = [
    ["Sleep", payload.Sleep_Hours_Per_Night],
    ["Study", payload.Study_Hours],
    ["Social media", payload.Avg_Daily_Usage_Hours],
    ["Activity", payload.Physical_Activity_Hours],
  ];
  const chart = document.getElementById("hours-chart");
  chart.innerHTML = rows.map(([name, h]) =>
    `<div class="bar-row"><span>${name}</span><div class="bar"><b data-w="${(h / 24) * 100}"></b></div><span>${h} h</span></div>`
  ).join("");
  requestAnimationFrame(() => requestAnimationFrame(() => {
    chart.querySelectorAll("b").forEach((b) => (b.style.width = b.dataset.w + "%"));
  }));

  resultsSection.scrollIntoView({ behavior: "smooth" });
}

// ---------- Reset ----------
document.getElementById("reset-btn").addEventListener("click", () => {
  form.reset();
  formError.hidden = true;
  form.querySelectorAll(".err").forEach((e) => (e.textContent = ""));
  form.querySelectorAll(".invalid").forEach((l) => l.classList.remove("invalid"));
  document.querySelectorAll(".val").forEach((v) => {
    v.textContent = form.elements[v.dataset.for].value;
  });
  resultsSection.hidden = true;
  document.getElementById("nav-results").hidden = true;
  document.getElementById("assessment").scrollIntoView({ behavior: "smooth" });
});
