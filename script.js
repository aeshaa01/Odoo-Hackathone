// ================= SUPABASE AUTH =================


// ================= SIGNUP =================

async function signup(event) {

    event.preventDefault();


    let name =
        document.getElementById("signupName").value.trim();

    let email =
        document.getElementById("signupEmail")
        .value
        .trim()
        .toLowerCase();

    let password =
        document.getElementById("signupPassword").value;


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

    let emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");
        return;

    }


    try {

        // Create account in Supabase

        const { data, error } =
            await supabase.auth.signUp({

                email: email,

                password: password

            });


        if (error) {

            alert(error.message);
            return;

        }


        // Save profile information

        if (data.user) {

            const { error: profileError } =
                await supabase
                .from("profiles")
                .insert({

                    id: data.user.id,

                    name: name,

                    email: email

                });


            if (profileError) {

                console.log(
                    "Profile error:",
                    profileError
                );

            }

        }


        alert(
            "Account created successfully!"
        );


        showLogin();


    }
    catch (error) {

        console.error(error);

        alert(
            "Something went wrong while creating the account."
        );

    }

}



// ================= LOGIN =================

async function login(event) {

    event.preventDefault();


    let email =
        document.getElementById("loginEmail")
        .value
        .trim()
        .toLowerCase();

    let password =
        document.getElementById("loginPassword")
        .value;


    // Empty email

    if (email === "") {

        alert("Please enter your email.");
        return;

    }


    // Email validation

    let emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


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


    try {

        // Login through Supabase

        const { data, error } =
            await supabase.auth.signInWithPassword({

                email: email,

                password: password

            });


        if (error) {

            alert(
                "Invalid email or password."
            );

            return;

        }


        // Get profile

        const { data: profile } =
            await supabase
            .from("profiles")
            .select("*")
            .eq("id", data.user.id)
            .single();


        // Keep localStorage for dashboard compatibility

        let loggedInUser = {

            id: data.user.id,

            name:
                profile?.name ||
                email.split("@")[0],

            email: email

        };


        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(loggedInUser)
        );


        alert("Login successful!");


        // Go to Dashboard

        window.location.href =
            "dashboard.html";


    }
    catch (error) {

        console.error(error);

        alert(
            "Something went wrong while logging in."
        );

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

async function forgotPassword(event) {

    event.preventDefault();


    let email =
        document
        .getElementById("forgotEmail")
        .value
        .trim()
        .toLowerCase();


    if (email === "") {

        alert("Please enter your email.");
        return;

    }


    try {

        const { error } =
            await supabase.auth
            .resetPasswordForEmail(
                email,
                {

                    redirectTo:
                        window.location.origin +
                        "/index.html"

                }
            );


        if (error) {

            alert(error.message);
            return;

        }


        alert(
            "Password reset email sent."
        );


        showLogin();


    }
    catch (error) {

        console.error(error);

        alert(
            "Something went wrong."
        );

    }

}



// ================= LOGOUT =================

async function logout() {

    try {

        await supabase.auth.signOut();

    }
    catch (error) {

        console.error(error);

    }


    localStorage.removeItem(
        "loggedInUser"
    );

}



// ================= SAVE TRIP =================

function saveTrip(event) {

    event.preventDefault();


    let tripName =
        document
        .getElementById("tripName")
        .value
        .trim();


    let startDate =
        document
        .getElementById("startDate")
        .value;


    let endDate =
        document
        .getElementById("endDate")
        .value;


    let description =
        document
        .getElementById("tripDescription")
        .value
        .trim();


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

        alert(
            "End date cannot be before start date."
        );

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
        JSON.parse(
            localStorage.getItem("trips")
        ) || [];


    // Add trip

    trips.push(trip);


    // Save trip

    localStorage.setItem(
        "trips",
        JSON.stringify(trips)
    );


    alert(
        "Trip saved successfully!"
    );


    // Go to My Trips

    window.location.href =
        "my-trips.html";

}



// ================= GO BACK =================

function goBack() {

    window.location.href =
        "dashboard.html";

}



// ================= LOAD MY TRIPS =================

function loadTrips() {

    let trips =
        JSON.parse(
            localStorage.getItem("trips")
        ) || [];


    let container =
        document.getElementById(
            "tripsContainer"
        );


    let noTrips =
        document.getElementById(
            "noTrips"
        );


    if (trips.length === 0) {

        noTrips.style.display =
            "block";

        return;

    }


    noTrips.style.display =
        "none";


    container.innerHTML =
        "";


    trips.forEach(function(trip) {

        let card =
            document.createElement("div");


        card.className =
            "trip-list-card";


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
                    ${
                        trip.description ||
                        "No description added."
                    }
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
        JSON.parse(
            localStorage.getItem("trips")
        ) || [];


    trips =
        trips.filter(function(trip) {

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


    window.location.href =
        "itinerary.html";

}



// ================= RUN ON MY TRIPS PAGE =================

if (
    document.getElementById(
        "tripsContainer"
    )
) {

    loadTrips();

}



// ================= ADD STOP =================

function addStop() {

    let container =
        document.getElementById(
            "stopsContainer"
        );


    let stopCount =
        container.querySelectorAll(
            ".stop-card"
        ).length + 1;


    let stop =
        document.createElement("div");


    stop.className =
        "stop-card";


    stop.innerHTML = `

        <div class="stop-number">
            ${stopCount}
        </div>


        <div class="stop-content">

            <h2>
                Stop ${stopCount}
            </h2>


            <div class="form-group">

                <label>
                    City
                </label>


                <select>

                    <option value="">
                        Select a city
                    </option>


                    <option value="Paris">
                        Paris, France
                    </option>


                    <option value="London">
                        London, United Kingdom
                    </option>


                    <option value="Tokyo">
                        Tokyo, Japan
                    </option>


                    <option value="Dubai">
                        Dubai, UAE
                    </option>


                    <option value="New York">
                        New York, USA
                    </option>


                    <option value="Singapore">
                        Singapore
                    </option>

                </select>

            </div>


            <div class="date-row">

                <div class="form-group">

                    <label>
                        Start Date
                    </label>

                    <input
                        type="date"
                    >

                </div>


                <div class="form-group">

                    <label>
                        End Date
                    </label>

                    <input
                        type="date"
                    >

                </div>

            </div>


            <div class="form-group">

                <label>
                    Activities
                </label>


                <div class="activity-list">


                    <label
                        class="activity-option"
                    >

                        <input
                            type="checkbox"
                            value="Sightseeing"
                        >

                        Sightseeing

                    </label>


                    <label
                        class="activity-option"
                    >

                        <input
                            type="checkbox"
                            value="Food Tour"
                        >

                        Food Tour

                    </label>


                    <label
                        class="activity-option"
                    >

                        <input
                            type="checkbox"
                            value="Adventure"
                        >

                        Adventure

                    </label>


                    <label
                        class="activity-option"
                    >

                        <input
                            type="checkbox"
                            value="Shopping"
                        >

                        Shopping

                    </label>

                </div>

            </div>


            <div class="stop-actions">

                <button
                    type="button"
                    onclick="moveUp(this)"
                >
                    ↑ Move Up
                </button>


                <button
                    type="button"
                    onclick="moveDown(this)"
                >
                    ↓ Move Down
                </button>


                <button
                    type="button"
                    class="delete-button"
                    onclick="removeStop(this)"
                >
                    Delete
                </button>

            </div>

        </div>

    `;


    container.appendChild(stop);

}



// ================= DELETE STOP =================

function removeStop(button) {

    let stop =
        button.closest(
            ".stop-card"
        );


    stop.remove();


    updateStopNumbers();

}



// ================= MOVE UP =================

function moveUp(button) {

    let currentStop =
        button.closest(
            ".stop-card"
        );


    let previousStop =
        currentStop.previousElementSibling;


    if (previousStop) {

        currentStop.parentNode.insertBefore(
            currentStop,
            previousStop
        );


        updateStopNumbers();

    }

}



// ================= MOVE DOWN =================

function moveDown(button) {

    let currentStop =
        button.closest(
            ".stop-card"
        );


    let nextStop =
        currentStop.nextElementSibling;


    if (nextStop) {

        currentStop.parentNode.insertBefore(
            nextStop,
            currentStop
        );


        updateStopNumbers();

    }

}



// ================= UPDATE STOP NUMBERS =================

function updateStopNumbers() {

    let stops =
        document.querySelectorAll(
            ".stop-card"
        );


    stops.forEach(
        function(stop, index) {

            stop.querySelector(
                ".stop-number"
            ).innerText =
                index + 1;


            stop.querySelector(
                "h2"
            ).innerText =
                "Stop " +
                (index + 1);

        }
    );

}



// ================= SAVE ITINERARY =================

function saveItinerary() {

    let stops = [];


    let stopCards =
        document.querySelectorAll(
            ".stop-card"
        );


    stopCards.forEach(
        function(card) {

            let city =
                card.querySelector(
                    "select"
                ).value;


            let dates =
                card.querySelectorAll(
                    'input[type="date"]'
                );


            let startDate =
                dates[0].value;


            let endDate =
                dates[1].value;


            let checkedActivities =
                card.querySelectorAll(
                    '.activity-option input[type="checkbox"]:checked'
                );


            let activities = [];


            checkedActivities.forEach(
                function(input) {

                    activities.push(
                        input.value
                    );

                }
            );


            if (city !== "") {

                stops.push({

                    city: city,

                    startDate:
                        startDate,

                    endDate:
                        endDate,

                    activities:
                        activities

                });

            }

        }
    );


    if (stops.length === 0) {

        alert(
            "Please select at least one city."
        );

        return;

    }


    localStorage.setItem(
        "itineraryStops",
        JSON.stringify(stops)
    );


    alert(
        "Itinerary saved successfully!"
    );

}