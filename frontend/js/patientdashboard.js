const backendURL = "http://localhost:5001";

/* ================= AUTH CHECK ================= */
const patientId = localStorage.getItem("id");
const patientName = localStorage.getItem("name");

if (!patientId || !patientName) {
    alert("Please login");
    window.location.href = "./signin.html";
}

/* ================= WELCOME USER ================= */
document.querySelector(".patient-name").innerText = `Hi ${patientName}`;

/* ================= FETCH APPOINTMENTS ================= */
async function fetchAppointments() {
    try {
        const res = await fetch(`${backendURL}/appointments/patapp/${patientId}`);
        const data = await res.json();
        renderAppointments(data.Appointments || []);
    } catch (err) {
        console.error("Appointments error:", err);
    }
}

fetchAppointments();

/* ================= RENDER APPOINTMENTS ================= */
function renderAppointments(appointments) {
    const container = document.querySelector(".appointment-info");
    container.innerHTML = "";

    if (appointments.length === 0) {
        container.innerText = "No Appointments";
        return;
    }

    appointments.forEach(app => {
        const div = document.createElement("div");

        const date = new Date(app.date).toISOString().split("T")[0];

        div.innerHTML = `
            <img src="${app.doctorId.image}" width="60" />
            <p>
              Doctor: ${app.doctorId.name}<br>
              Date: ${date}<br>
              Time: ${app.startTime} - ${app.endTime}
            </p>
            <button onclick="deleteAppointment('${app._id}') ">Cancel</button>
        `;

        container.appendChild(div);
    });
}

/* ================= DELETE APPOINTMENT ================= */
async function deleteAppointment(id) {
    if (!confirm("Delete appointment?")) return;

    await fetch(`${backendURL}/appointments/delete/${id}`, {
        method: "DELETE"
    });

    fetchAppointments();
}

/* ================= FETCH DOCTORS ================= */
async function fetchDoctors() {
    try {
        const res = await fetch(`${backendURL}/doctors/all`);
        const data = await res.json();
        renderDoctors(data.Doctors || []);
    } catch (err) {
        console.error("Doctors error:", err);
    }
}

fetchDoctors();

/* ================= RENDER DOCTORS ================= */
function renderDoctors(doctors) {
    const container = document.querySelector(".doctors-container");
    container.innerHTML = "";

    doctors.forEach(doc => {
        const card = document.createElement("div");
        card.className = "doctor-card";

       card.innerHTML = `
    <img src="${doc.image}" class="doctor-img">
    <h3 class="doctor-name">${doc.name.toUpperCase()}</h3>
    <p class="doctor-specialization">${doc.specialization.toUpperCase()} Specialist</p>
    <button onclick="openModal('${doc._id}')">Book</button>
`;


        container.appendChild(card);
    });
}

/* ================= BOOK MODAL ================= */
function openModal(doctorId) {
    const modal = document.createElement("div");

    modal.innerHTML = `
      <div style="background:#fff;padding:20px">
        <input type="date" id="date">
        <select id="time">
          <option value="10:00-11:00">10-11</option>
          <option value="11:00-12:00">11-12</option>
          <option value="12:00-13:00">12-1</option>
        </select>
        <button id="confirm">Confirm</button>
        <button id="close">Close</button>
      </div>
    `;

    document.body.appendChild(modal);

    document.getElementById("close").onclick = () => modal.remove();

    document.getElementById("confirm").onclick = async () => {
        const date = document.getElementById("date").value;
        const [startTime, endTime] =
            document.getElementById("time").value.split("-");

        if (!date) return alert("Select date");

        await fetch(`${backendURL}/appointments/add`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                doctorId,
                patientId,
                date,
                startTime,
                endTime
            })
        });

        modal.remove();
        fetchAppointments();
        alert("Appointment booked");
    };
}

/* ================= LOGOUT ================= */
document.querySelector(".logout-btn").addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "../index.html";
});
