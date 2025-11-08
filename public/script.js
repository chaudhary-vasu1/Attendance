const API_URL = "http://localhost:5000/api/students";

// ✅ Add Attendance
document.getElementById("attendanceForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const rollNumber = document.getElementById("rollNumber").value;
  const lecture = document.getElementById("lecture").value;
  const present = document.getElementById("present").value === "true";

  const data = { name, rollNumber, lecture, present };

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    alert(result.message);
    e.target.reset();
    fetchRecords();
  } catch (err) {
    alert("❌ Failed to add attendance");
    console.error(err);
  }
});

// ✅ Fetch and Display Records
async function fetchRecords() {
  try {
    const res = await fetch(API_URL);
    const students = await res.json();

    const tbody = document.querySelector("#attendanceTable tbody");
    tbody.innerHTML = "";

    students.forEach((s) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${s.name}</td>
        <td>${s.rollNumber}</td>
        <td>${s.lecture}</td>
        <td>${s.present ? "✅ Present" : "❌ Absent"}</td>
        <td>${s.date}</td>
        <td>${s.time}</td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error("Error loading records:", err);
  }
}

// ✅ Reset Records
async function resetRecords() {
  if (!confirm("Are you sure you want to clear all records?")) return;

  try {
    const res = await fetch(`${API_URL}/reset`, { method: "DELETE" });
    const result = await res.json();
    alert(result.message);
    fetchRecords();
  } catch (err) {
    alert("❌ Failed to reset records");
    console.error(err);
  }
}

// Load records when page loads
fetchRecords();
