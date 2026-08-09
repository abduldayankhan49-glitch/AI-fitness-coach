/* =========================================
   AI FITNESS COACH
   JAVASCRIPT
========================================= */


/* ================= HELPERS ================= */

const $ = (id) => {
    return document.getElementById(id);
};

const $$ = (selector) => {
    return [...document.querySelectorAll(selector)];
};


/* ================= STATE ================= */

let user =
    JSON.parse(
        localStorage.getItem("fitnessUser")
    ) || null;

let progress =
    JSON.parse(
        localStorage.getItem("fitnessProgress")
    ) || [];

let activities =
    JSON.parse(
        localStorage.getItem("fitnessActivities")
    ) || [];

let completedWorkouts =
    Number(
        localStorage.getItem("completedWorkouts")
    ) || 0;

let assignment =
    JSON.parse(
        localStorage.getItem("fitnessAssignment")
    ) || null;


/* ================= TOAST ================= */

function showToast(message) {

    const toast = $("toast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer =
        setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);
}


/* ================= ACTIVITY ================= */

function addActivity(text) {

    activities.unshift({

        text: text,

        time:
            new Date().toLocaleString()

    });

    activities =
        activities.slice(0, 20);

    localStorage.setItem(
        "fitnessActivities",
        JSON.stringify(activities)
    );

    renderAdmin();
}


/* ================= AUTH ================= */

function showLogin() {

    $("loginPage")
        .classList.remove("hidden");

    $("signupPage")
        .classList.add("hidden");

    $("app")
        .classList.add("hidden");
}


function showSignup() {

    $("loginPage")
        .classList.add("hidden");

    $("signupPage")
        .classList.remove("hidden");

    $("app")
        .classList.add("hidden");
}


function startApp() {

    $("loginPage")
        .classList.add("hidden");

    $("signupPage")
        .classList.add("hidden");

    $("app")
        .classList.remove("hidden");


    const name =
        user?.name || "User";


    $("welcomeText").textContent =
        `Welcome back, ${name.split(" ")[0]}!`;


    $("avatar").textContent =
        name.charAt(0).toUpperCase();


    $("studentName").value =
        user?.name || "";


    $("studentEmail").value =
        user?.email || "";


    renderProgress();

    renderAdmin();

    updateAssignmentStatus();

}


/* ================= LOGIN ================= */

$("loginForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const email =
                $("loginEmail")
                    .value
                    .trim();


            const password =
                $("loginPassword")
                    .value;


            const savedAccount =
                JSON.parse(
                    localStorage.getItem(
                        "fitnessAccount"
                    )
                );


            const demoLogin =
                email === "demo@aifitness.com" &&
                password === "123456";


            const savedLogin =
                savedAccount &&
                email === savedAccount.email &&
                password === savedAccount.password;


            if (!demoLogin && !savedLogin) {

                showToast(
                    "Invalid email or password."
                );

                return;

            }


            if (demoLogin) {

                user = {

                    name: "Demo User",

                    email:
                        "demo@aifitness.com"

                };

            } else {

                user = {

                    name:
                        savedAccount.name,

                    email:
                        savedAccount.email

                };

            }


            localStorage.setItem(
                "fitnessUser",
                JSON.stringify(user)
            );


            addActivity(
                "User logged in"
            );


            startApp();


            showToast(
                "Login successful!"
            );

        }
    );


/* ================= SIGNUP ================= */

$("signupForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                $("signupName")
                    .value
                    .trim();


            const email =
                $("signupEmail")
                    .value
                    .trim();


            const password =
                $("signupPassword")
                    .value;


            const confirm =
                $("signupConfirm")
                    .value;


            if (password !== confirm) {

                showToast(
                    "Passwords do not match."
                );

                return;

            }


            const account = {

                name: name,

                email: email,

                password: password

            };


            localStorage.setItem(
                "fitnessAccount",
                JSON.stringify(account)
            );


            user = {

                name: name,

                email: email

            };


            localStorage.setItem(
                "fitnessUser",
                JSON.stringify(user)
            );


            addActivity(
                "New account created"
            );


            startApp();


            showToast(
                "Account created successfully!"
            );

        }
    );


$("showSignup")
    .addEventListener(
        "click",
        showSignup
    );


$("showLogin")
    .addEventListener(
        "click",
        showLogin
    );


$("forgotBtn")
    .addEventListener(
        "click",
        function() {

            showToast(
                "Demo: use demo@aifitness.com / 123456"
            );

        }
    );


/* ================= LOGOUT ================= */

$("logoutBtn")
    .addEventListener(
        "click",
        function() {

            localStorage.removeItem(
                "fitnessUser"
            );

            user = null;

            showLogin();

            showToast(
                "Logged out successfully."
            );

        }
    );


/* ================= NAVIGATION ================= */

function navigate(page) {

    $$(".nav-item")
        .forEach(
            button => {

                button.classList.toggle(
                    "active",
                    button.dataset.page === page
                );

            }
        );


    $$(".page-section")
        .forEach(
            section => {

                section.classList.remove(
                    "active"
                );

            }
        );


    const selected =
        $("page-" + page);


    if (selected) {

        selected.classList.add(
            "active"
        );

    }


    const titles = {

        dashboard: "Dashboard",

        body: "Body Analysis",

        workout: "Workout Plan",

        diet: "Diet Plan",

        tracking: "Progress Tracking",

        assignment: "Assignment",

        admin: "Admin Panel"

    };


    $("pageTitle").textContent =
        titles[page] || "Dashboard";


    $("sidebar")
        .classList.remove("open");


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


$$(".nav-item")
    .forEach(
        button => {

            button.addEventListener(
                "click",
                function() {

                    navigate(
                        button.dataset.page
                    );

                }
            );

        }
    );


$$("[data-go]")
    .forEach(
        button => {

            button.addEventListener(
                "click",
                function() {

                    navigate(
                        button.dataset.go
                    );

                }
            );

        }
    );


/* ================= MOBILE MENU ================= */

$("menuBtn")
    .addEventListener(
        "click",
        function() {

            $("sidebar")
                .classList.toggle("open");

        }
    );


/* ================= NOTIFICATION ================= */

$("notificationBtn")
    .addEventListener(
        "click",
        function() {

            if (activities.length) {

                showToast(
                    activities[0].text
                );

            } else {

                showToast(
                    "No new notifications."
                );

            }

        }
    );


/* ================= WORKOUT ================= */

$$("[data-complete]")
    .forEach(
        button => {

            button.addEventListener(
                "click",
                function() {

                    completedWorkouts++;


                    localStorage.setItem(
                        "completedWorkouts",
                        completedWorkouts
                    );


                    button.textContent =
                        "✓ Done";


                    button.disabled = true;


                    addActivity(
                        `${button.dataset.complete} workout completed`
                    );


                    showToast(
                        `${button.dataset.complete} completed!`
                    );

                }
            );

        }
    );


/* ================= BODY ANALYSIS ================= */

$("bodyForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const age =
                Number(
                    $("age").value
                );


            const height =
                Number(
                    $("height").value
                );


            const weight =
                Number(
                    $("weight").value
                );


            const gender =
                $("gender").value;


            const activity =
                $("activity").value;


            const goal =
                $("goal").value;


            const heightMeters =
                height / 100;


            const bmi =
                weight /
                (
                    heightMeters *
                    heightMeters
                );


            let bmiLabel;


            if (bmi < 18.5) {

                bmiLabel =
                    "Underweight";

            } else if (bmi < 25) {

                bmiLabel =
                    "Healthy range";

            } else if (bmi < 30) {

                bmiLabel =
                    "Overweight";

            } else {

                bmiLabel =
                    "Obesity range";

            }


            const activityMultiplier = {

                "Sedentary": 1.2,

                "Lightly Active": 1.375,

                "Moderately Active": 1.55,

                "Very Active": 1.725

            };


            const multiplier =
                activityMultiplier[
                    activity
                ] || 1.2;


            let bmr;


            if (gender === "Male") {

                bmr =
                    10 * weight +
                    6.25 * height -
                    5 * age +
                    5;

            } else {

                bmr =
                    10 * weight +
                    6.25 * height -
                    5 * age -
                    161;

            }


            const calories =
                Math.round(
                    bmr * multiplier
                );


            $("resultBmi")
                .textContent =
                bmi.toFixed(1);


            $("bmiLabel")
                .textContent =
                bmiLabel;


            $("resultCalories")
                .textContent =
                calories + " kcal";


            $("resultGoal")
                .textContent =
                goal;


            $("bodyResult")
                .classList.remove(
                    "hidden"
                );


            $("dashBmi")
                .textContent =
                bmi.toFixed(1);


            $("dashWeight")
                .textContent =
                weight + " kg";


            localStorage.setItem(
                "fitnessBody",
                JSON.stringify({

                    bmi: bmi,

                    weight: weight,

                    calories: calories,

                    goal: goal

                })
            );


            addActivity(
                "Body analysis completed"
            );


            showToast(
                "Body analysis completed!"
            );

        }
    );


/* ================= PROGRESS ================= */

$("progressForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const weight =
                Number(
                    $("progressWeight").value
                );


            const steps =
                Number(
                    $("progressSteps").value
                );


            progress.unshift({

                weight: weight,

                steps: steps,

                date:
                    new Date()
                        .toLocaleDateString()

            });


            localStorage.setItem(
                "fitnessProgress",
                JSON.stringify(progress)
            );


            $("progressForm").reset();


            renderProgress();


            addActivity(
                `Progress added: ${weight} kg`
            );


            showToast(
                "Progress saved!"
            );

        }
    );


function renderProgress() {

    const list =
        $("progressList");


    if (!progress.length) {

        list.innerHTML =
            `<p class="muted">
                No progress entries yet.
             </p>`;

        return;

    }


    list.innerHTML =
        progress
            .map(
                item => `

                <div class="progress-item">

                    <div>

                        <strong>
                            ${item.weight} kg
                        </strong>

                        <small>
                            ·
                            ${item.steps.toLocaleString()}
                            steps
                        </small>

                    </div>

                    <small>
                        ${item.date}
                    </small>

                </div>

            `
            )
            .join("");

}


$("clearProgress")
    .addEventListener(
        "click",
        function() {

            if (!progress.length) {

                showToast(
                    "No progress history."
                );

                return;

            }


            if (
                confirm(
                    "Clear all progress history?"
                )
            ) {

                progress = [];


                localStorage.setItem(
                    "fitnessProgress",
                    "[]"
                );


                renderProgress();


                addActivity(
                    "Progress history cleared"
                );


                showToast(
                    "Progress history cleared."
                );

            }

        }
    );


/* ================= ASSIGNMENT ================= */

$("assignmentForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const link =
                $("projectLink")
                    .value
                    .trim();


            try {

                new URL(link);

            } catch {

                showToast(
                    "Enter a valid project URL."
                );

                return;

            }


            assignment = {

                name:
                    $("studentName").value.trim(),

                email:
                    $("studentEmail").value.trim(),

                link: link,

                comments:
                    $("comments").value.trim(),

                submittedAt:
                    new Date().toLocaleString()

            };


            localStorage.setItem(
                "fitnessAssignment",
                JSON.stringify(
                    assignment
                )
            );


            updateAssignmentStatus();


            addActivity(
                "Assignment submitted successfully"
            );


            showToast(
                "Assignment submitted successfully!"
            );

        }
    );


function updateAssignmentStatus() {

    const status =
        $("assignmentStatus");


    if (assignment) {

        status.textContent =
            "Submitted";


        status.style.color =
            "#72a62f";


        status.style.borderColor =
            "#72a62f";

    }

}


/* ================= ADMIN ================= */

function renderAdmin() {

    $("assignmentCount")
        .textContent =
        assignment ? "1" : "0";


    $("workoutCount")
        .textContent =
        completedWorkouts;


    const account =
        localStorage.getItem(
            "fitnessAccount"
        );


    $("userCount")
        .textContent =
        account ? "2" : "1";


    const list =
        $("activityList");


    if (!activities.length) {

        list.innerHTML =
            `<p class="muted">
                No activity yet.
             </p>`;

        return;

    }


    list.innerHTML =
        activities
            .slice(0, 10)
            .map(
                activity => `

                <div class="activity-item">

                    <strong>
                        ${activity.text}
                    </strong>

                    <small>
                        ${activity.time}
                    </small>

                </div>

            `
            )
            .join("");

}


$("refreshAdmin")
    .addEventListener(
        "click",
        function() {

            renderAdmin();

            showToast(
                "Admin data refreshed."
            );

        }
    );


/* ================= LOAD ================= */

window.addEventListener(
    "load",
    function() {

        const savedBody =
            JSON.parse(
                localStorage.getItem(
                    "fitnessBody"
                )
            );


        if (savedBody) {

            $("dashWeight")
                .textContent =
                savedBody.weight + " kg";


            $("dashBmi")
                .textContent =
                savedBody.bmi.toFixed(1);

        }


        if (user) {

            startApp();

        } else {

            showLogin();

        }

    }
);