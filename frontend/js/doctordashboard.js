const backendURL = "http://localhost:5001/";

/* ================= AUTH CHECK ================= */
const id = localStorage.getItem("id");
const name = localStorage.getItem("name");

if (!id || !name) {
    alert("Please login first");
    window.location.href = "./signin.html";
}

/* ================= WELCOME ================= */
document.querySelector(".doctor-name").innerText = `Hi ${name}`;

/* ================= FETCH DOCTOR DATA ================= */
async function fetchYourData(id) {
    try {
        const response = await fetch(`${backendURL}doctors/getdoctor/${id}`);
        if (!response.ok) throw new Error("Failed to fetch doctor data");
        const data = await response.json();

        document.querySelector("#videoCall").textContent = data.Doctor.videoCall || "NO";
    } catch (error) {
        console.error("Error loading doctor data:", error);
        document.querySelector("#videoCall").textContent = "NO";
    }
}

fetchYourData(id);

/* ================= FETCH APPOINTMENTS ================= */
async function fetchAppointments(id) {
    try {
        const response = await fetch(`${backendURL}appointments/docapp/${id}`);
        if (!response.ok) throw new Error("Failed to fetch appointments");
        const data = await response.json();

        renderAppointments(data.Appointments || []);
    } catch (error) {
        console.error("Error fetching appointments:", error);
        document.querySelector(".appointment-info").textContent = "Failed to load appointments";
    }
}

fetchAppointments(id);

/* ================= RENDER APPOINTMENTS ================= */
function renderAppointments(appointments) {
    const container = document.querySelector(".appointment-info");
    container.innerHTML = "";

    if (appointments.length === 0) {
        container.textContent = "No Appointments";
        return;
    }

    appointments.forEach(appointment => {
        const div = document.createElement("div");
        div.className = "appointment-card";

        // Format date
        const date = new Date(appointment.date).toISOString().split("T")[0];

        // Patient image
        const img = document.createElement("img");
        img.src = appointment.patientId?.image || "./default-user.png";
        img.className = "patient-image";

        // Appointment info
        const info = document.createElement("p");
        info.textContent = `Name: ${appointment.patientId?.name || "Unknown"} | Date: ${date} | Start: ${appointment.startTime} | End: ${appointment.endTime}` ;

        // Cancel button
        const cancelBtn = document.createElement("button");
        cancelBtn.textContent = "Cancel";
        cancelBtn.className = "cancel-btn";

        cancelBtn.onclick = () => deleteAppointment(appointment._id);

        div.append(img, info, cancelBtn);
        container.appendChild(div);
    });
}

/* ================= DELETE APPOINTMENT ================= */
async function deleteAppointment(appointmentId) {
    if (!confirm("Are you sure you want to delete this appointment?")) return;

    try {
        const response = await fetch(`${backendURL}appointments/delete/${appointmentId}`, {
            method: "DELETE"
        });

        if (!response.ok) throw new Error("Failed to delete appointment");

        alert("Appointment deleted successfully");
        fetchAppointments(id);
    } catch (error) {
        console.error(error);
        alert("Error deleting appointment");
    }
}



/* ================= LOGOUT ================= */
document.querySelector(".logout-btn").addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "../index.html";
});
