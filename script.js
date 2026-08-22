// Get users saved in browser
let users = JSON.parse(localStorage.getItem("users")) || [];


// ================= SIGNUP =================

function signup(event) {

    event.preventDefault();

    let name = document.getElementById("signupName").value.trim();
    let email = document.getElementById("signupEmail").value.trim();
    let password = document.getElementById("signupPassword").value;

    if (name === "" || email === "" || password === "") {
        alert("Please fill all fields.");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }

    // Check existing email
    let existingUser = users.find(function(user) {
        return user.email === email;
    });

    if (existingUser) {
        alert("Account already exists.");
        return;
    }

    // Create new user
    let user = {
        name: name,
        email: email,
        password: password
    };

    users.push(user);

    // Save user permanently in browser
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");

    showLogin();
}


// ================= LOGIN =================

function login(event) {

    event.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value;

    if (email === "" || password === "") {
        alert("Please enter email and password.");
        return;
    }

    let user = users.find(function(user) {

        return user.email === email &&
               user.password === password;

    });

    if (user) {

        // Save logged-in user
        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(user)
        );

        alert("Login successful!");

        // Go to dashboard
        window.location.href = "dashboard.html";

    } else {

        alert("Invalid email or password.");

    }
}


// ================= SHOW LOGIN =================

function showLogin() {

    document.getElementById("loginForm")
        .classList.remove("hidden");

    document.getElementById("signupForm")
        .classList.add("hidden");

    document.getElementById("forgotForm")
        .classList.add("hidden");
}


// ================= SHOW SIGNUP =================

function showSignup() {

    document.getElementById("loginForm")
        .classList.add("hidden");

    document.getElementById("signupForm")
        .classList.remove("hidden");

    document.getElementById("forgotForm")
        .classList.add("hidden");
}


// ================= SHOW FORGOT =================

function showForgot() {

    document.getElementById("loginForm")
        .classList.add("hidden");

    document.getElementById("signupForm")
        .classList.add("hidden");

    document.getElementById("forgotForm")
        .classList.remove("hidden");
}


// ================= FORGOT PASSWORD =================

function forgotPassword(event) {

    event.preventDefault();

    let email = document.getElementById("forgotEmail").value.trim();

    if (email === "") {
        alert("Please enter your email.");
        return;
    }

    let user = users.find(function(user) {
        return user.email === email;
    });

    if (user) {

        alert("Password reset option available.");
        showLogin();

    } else {

        alert("No account found with this email.");

    }
}


// ================= LOGOUT =================

function logout() {

    localStorage.removeItem("loggedInUser");

}