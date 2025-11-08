const baseUrl = "http://localhost:5000";

// Fetch all students
async function loadStudents() {
  try {
    const res = await fetch(`${baseUrl}/api/students`);
    const students = await res.json();

    const list = document.getElementById("studentList");
    list.innerHTML = students.length
      ? students.map(s => `<option value="${s._id}">${s.name} (${s.rollNumber})</option>`).join("")
      : "<option disabled>No students found</option>";
  } catch (err) {
    console.error("Failed to load students:", err);
  }
}

// Fetch attendance records
async function loadAttendance() {
  try {
    const res = await fetch(`${baseUrl}/api/attendance`);
    const data = await res.json();
    const tbody = document.querySelector("#attendanceTable tbody");

    tbody.innerHTML = data.length
      ? data.map(a => `
        <tr>
          <td>${a.student?.name || "Unknown"}</td>
          <td>${a.student?.rollNumber || "-"}</td>
          <td style="color:${a.status === "Present" ? "#4CAF50" : "#f44336"}">${a.status}</td>
          <td>${new Date(a.date).toLocaleString()}</td>
        </tr>
      `).join("")
      : `<tr><td colspan="4">No attendance records yet.</td></tr>`;
  } catch (err) {
    console.error("Failed to load attendance:", err);
  }
}

// Add new student
document.getElementById("addStudentForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const rollNumber = document.getElementById("studentRoll").value.trim();

  if (!name || !rollNumber) return alert("Please fill all fields!");

  try {
    const res = await fetch(`${baseUrl}/api/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, rollNumber }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("✅ Student added successfully!");
      e.target.reset();
      loadStudents();
    } else {
      alert("❌ " + data.message);
    }
  } catch (err) {
    alert("⚠️ Failed to connect to backend.");
  }
});

// Mark attendance
async function markAttendance(status) {
  const studentId = document.getElementById("studentList").value;
  if (!studentId) return alert("Please select a student first!");

  try {
    const res = await fetch(`${baseUrl}/api/attendance`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId, status }),
    });

    if (res.ok) {
      alert(`✅ ${status} marked successfully`);
      loadAttendance();
    } else {
      alert("❌ Failed to mark attendance");
    }
  } catch (err) {
    alert("⚠️ Could not connect to server.");
  }
}

// Button listeners
document.getElementById("presentBtn").addEventListener("click", () => markAttendance("Present"));
document.getElementById("absentBtn").addEventListener("click", () => markAttendance("Absent"));

// Initial Load
loadStudents();
loadAttendance();
