const backendURL = "http://localhost:5001/"
const spinner = document.getElementById("spinner");

// Navigation
document.querySelector("#index h1").addEventListener("click", () => {
    window.location.href = "../index.html";
});
document.querySelector("#signin").addEventListener("click", () => {
    window.location.href = "./signin.html";
});
document.querySelector("#home").addEventListener("click", () => {
    window.location.href = "../index.html";
});

// Toggle forms
function showDoctorForm() {
    document.getElementById('doctorForm').style.display = 'block';
    document.getElementById('patientForm').style.display = 'none';
}

function showPatientForm() {
    document.getElementById('doctorForm').style.display = 'none';
    document.getElementById('patientForm').style.display = 'block';
}

// ================= PATIENT SIGNUP =================
const patientForm = document.getElementById('patientForm');
patientForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    spinner.removeAttribute('hidden');

    const patientData = {
        name: document.getElementById('patientName').value.trim(),
        email: document.getElementById('patientEmail').value.trim().toLowerCase(),
        password: document.getElementById('patientPassword').value.trim(),
        image: document.getElementById('patientImage').value.trim()
    };

    if (!patientData.name || !patientData.email || !patientData.password) {
        spinner.setAttribute('hidden', '');
        return alert("Please fill in all required fields");
    }

    try {
        const response = await fetch(`${backendURL}patients/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(patientData)
        });

        const data = await response.json();
        spinner.setAttribute('hidden', '');
        alert(data.message);

        if (response.ok) window.location.href = './signin.html';
    } catch (error) {
        spinner.setAttribute('hidden', '');
        console.error("Patient signup error:", error);
        alert("Signup failed. Check console for details.");
    }
});

// ================= DOCTOR SIGNUP =================
const doctorForm = document.getElementById('doctorForm');
doctorForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    spinner.removeAttribute('hidden');

    const doctorData = {
        name: document.getElementById('doctorName').value.trim(),
        email: document.getElementById('doctorEmail').value.trim().toLowerCase(),
        password: document.getElementById('doctorPassword').value.trim(),
        specialization: document.getElementById('doctorSpecialisation').value.trim(),
        image: document.getElementById('doctorImage').value.trim()
    };

    if (!doctorData.name || !doctorData.email || !doctorData.password || !doctorData.specialization) {
        spinner.setAttribute('hidden', '');
        return alert("Please fill in all required fields");
    }

    try {
        const response = await fetch(`${backendURL}doctors/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(doctorData)
        });

        const data = await response.json();
        spinner.setAttribute('hidden', '');
        alert(data.message);

        if (response.ok) window.location.href = './signin.html';
    } catch (error) {
        spinner.setAttribute('hidden', '');
        console.error("Doctor signup error:", error);
        alert("Signup failed. Check console for details.");
    }
});
