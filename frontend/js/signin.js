const backendURL = "http://localhost:5001/"
const spinner = document.getElementById("spinner");

// Navigation buttons
document.querySelector("#index h1").addEventListener("click", () => {
    window.location.href = "../index.html";
});
document.querySelector("#home").addEventListener("click", () => {
    window.location.href = "../index.html";
});
document.querySelector("#signup").addEventListener("click", () => {
    window.location.href = "./signup.html";
});
document.querySelector("#admin").addEventListener("click", () => {
    window.location.href = "./admin.html";
});

// ================= PATIENT LOGIN =================
const patientForm = document.querySelector(".patient form");
patientForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    spinner.removeAttribute("hidden");

    const email = document.getElementById("patientEmail").value.trim();
    const password = document.getElementById("patientPassword").value.trim();

    if (!email || !password) {
        spinner.setAttribute("hidden", "");
        return alert("Enter all fields");
    }

    try {
        const res = await fetch(`${backendURL}patients/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        spinner.setAttribute("hidden", "");

        if (data.name) {
            // Save user info
            localStorage.setItem("name", data.name);
            localStorage.setItem("id", data._id || data.id);
            if (data.token) localStorage.setItem("token", data.token);

           
          alert("Login successful!");
setTimeout(() => {
  window.location.href = "patientdashboard.html";
}, 100);


        } else {
            alert(data.message || "No user found");
        }
        
    } catch (err) {
        spinner.setAttribute("hidden", "");
        console.error("Patient login error:", err);
        alert("Login failed. Check console for details.");
    }
});

// ================= DOCTOR LOGIN =================
const doctorForm = document.querySelector(".doctor form");
doctorForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    spinner.removeAttribute("hidden");

    const email = document.getElementById("doctorEmail").value.trim();
    const password = document.getElementById("doctorPassword").value.trim();

    if (!email || !password) {
        spinner.setAttribute("hidden", "");
        return alert("Enter all fields");
    }

    try {
        const res = await fetch(`${backendURL}doctors/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        spinner.setAttribute("hidden", "");

        if (data.name) {
            localStorage.setItem("name", data.name);
            localStorage.setItem("id", data._id || data.id);
            if (data.token) localStorage.setItem("token", data.token);

            alert("Login successful!");
            window.location.replace("./doctordashboard.html");
        } else {
            alert(data.message || "No user found");
        }
    } catch (err) {
        spinner.setAttribute("hidden", "");
        console.error("Doctor login error:", err);
        alert("Login failed. Check console for details.");
    }
});
