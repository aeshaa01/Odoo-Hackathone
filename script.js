// Get users saved in browser
let users = JSON.parse(localStorage.getItem("users")) || [];


// ================= SIGNUP =================

function signup(event) {

    event.preventDefault();

    let name = document.getElementById("signupName").value.trim();
    let email = document.getElementById("signupEmail").value.trim().toLowerCase();
    let password = document.getElementById("signupPassword").value;


    // Check empty fields
    if (name === "" || email === "" || password === "") {

        alert("Please fill all fields.");
        return;

    }


    // Password validation
    if (password.length < 6) {

        alert("Password must be at least 6 characters.");
        return;

    }


    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");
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


    // Create user
    let user = {

        name: name,
        email: email,
        password: password

    };


    // Add user
    users.push(user);


    // Save user
    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );


    alert("Account created successfully!");


    // Go to login
    showLogin();

}




// ================= LOGIN =================

function login(event) {

    event.preventDefault();


    let email = document
        .getElementById("loginEmail")
        .value
        .trim()
        .toLowerCase();

    let password = document
        .getElementById("loginPassword")
        .value;


    // Empty email
    if (email === "") {

        alert("Please enter your email.");
        return;

    }


    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");
        return;

    }


    // Empty password
    if (password === "") {

        alert("Please enter your password.");
        return;

    }


    // Password validation
    if (password.length < 6) {

        alert("Password must be at least 6 characters.");
        return;

    }


    // Find user
    let user = users.find(function(user) {

        return user.email === email &&
               user.password === password;

    });


    // Login successful
    if (user) {

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(user)
        );


        alert("Login successful!");


        // Go to Dashboard
        window.location.href = "dashboard.html";

    }


    // Login failed
    else {

        alert("Invalid email or password.");

    }

}



// ================= SHOW LOGIN =================

function showLogin() {

    document
        .getElementById("loginForm")
        .classList.remove("hidden");

    document
        .getElementById("signupForm")
        .classList.add("hidden");

    document
        .getElementById("forgotForm")
        .classList.add("hidden");

}



// ================= SHOW SIGNUP =================

function showSignup() {

    document
        .getElementById("loginForm")
        .classList.add("hidden");

    document
        .getElementById("signupForm")
        .classList.remove("hidden");

    document
        .getElementById("forgotForm")
        .classList.add("hidden");

}



// ================= SHOW FORGOT =================

function showForgot() {

    document
        .getElementById("loginForm")
        .classList.add("hidden");

    document
        .getElementById("signupForm")
        .classList.add("hidden");

    document
        .getElementById("forgotForm")
        .classList.remove("hidden");

}



// ================= FORGOT PASSWORD =================

function forgotPassword(event) {

    event.preventDefault();


    let email = document
        .getElementById("forgotEmail")
        .value
        .trim()
        .toLowerCase();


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

    }

    else {

        alert("No account found with this email.");

    }

}



// ================= LOGOUT =================

function logout() {

    localStorage.removeItem("loggedInUser");

}
// ================= SAVE TRIP =================

function saveTrip(event) {

    event.preventDefault();

    let tripName = document.getElementById("tripName").value.trim();
    let startDate = document.getElementById("startDate").value;
    let endDate = document.getElementById("endDate").value;
    let description = document.getElementById("tripDescription").value.trim();


    // Basic validation

    if (tripName === "") {

        alert("Please enter a trip name.");
        return;

    }


    if (startDate === "") {

        alert("Please select a start date.");
        return;

    }


    if (endDate === "") {

        alert("Please select an end date.");
        return;

    }


    // Check dates

    if (endDate < startDate) {

        alert("End date cannot be before start date.");
        return;

    }


    // Create trip object

    let trip = {

        id: Date.now(),

        name: tripName,

        startDate: startDate,

        endDate: endDate,

        description: description

    };


    // Get existing trips

    let trips =
        JSON.parse(localStorage.getItem("trips")) || [];


    // Add new trip

    trips.push(trip);


    // Save trips

    localStorage.setItem(
        "trips",
        JSON.stringify(trips)
    );


    alert("Trip saved successfully!");


    // Go to My Trips
    window.location.href = "my-trips.html";

}


// ================= GO BACK =================

function goBack() {

    window.location.href = "dashboard.html";

}

// ================= LOAD MY TRIPS =================

function loadTrips() {

    let trips =
        JSON.parse(localStorage.getItem("trips")) || [];

    let container =
        document.getElementById("tripsContainer");

    let noTrips =
        document.getElementById("noTrips");


    if (trips.length === 0) {

        noTrips.style.display = "block";

        return;

    }


    noTrips.style.display = "none";


    container.innerHTML = "";


    trips.forEach(function(trip) {

        let card = document.createElement("div");

        card.className = "trip-list-card";


        card.innerHTML = `

            <div>

                <h2>
                    ${trip.name}
                </h2>

                <p>
                    📅 ${trip.startDate}
                    → ${trip.endDate}
                </p>

                <p>
                    🌍 Destinations: 0
                </p>

                <p>
                    ${trip.description || "No description added."}
                </p>

            </div>


            <div class="trip-actions">

                <button
                    onclick="viewTrip(${trip.id})"
                >
                    View
                </button>

                <button
                    onclick="deleteTrip(${trip.id})"
                    class="delete-button"
                >
                    Delete
                </button>

            </div>

        `;


        container.appendChild(card);

    });

}


// ================= DELETE TRIP =================

function deleteTrip(id) {

    let trips =
        JSON.parse(localStorage.getItem("trips")) || [];


    trips = trips.filter(function(trip) {

        return trip.id !== id;

    });


    localStorage.setItem(
        "trips",
        JSON.stringify(trips)
    );


    loadTrips();

}


// ================= VIEW TRIP =================

function viewTrip(id) {

    localStorage.setItem(
        "selectedTrip",
        id
    );

    alert("Trip selected. Itinerary Builder will be connected next.");

}


// ================= RUN ON MY TRIPS PAGE =================

if (document.getElementById("tripsContainer")) {

    loadTrips();

}