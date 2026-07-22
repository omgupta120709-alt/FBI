// ======================================
// FBI DATABASE V3
// ======================================

// Loading Elements
const loading = document.getElementById("loading");
const main = document.getElementById("main");
const dashboard = document.getElementById("dashboard");
const caseFile = document.getElementById("caseFile");

const bar = document.getElementById("bar");
const percent = document.getElementById("percent");

// Case File Elements
const suspectName = document.getElementById("suspectName");
const backBtn = document.getElementById("backBtn");

// Buttons
const enterBtn = document.getElementById("enterBtn");
const openButtons = document.querySelectorAll(".openCase");


// ======================================
// LOADING ANIMATION
// ======================================

let progress = 0;

let loader = setInterval(function () {

    progress++;

    bar.style.width = progress + "%";
    percent.innerHTML = progress + "%";

    if (progress >= 100) {

        clearInterval(loader);

        percent.innerHTML = "ACCESS GRANTED";

        setTimeout(function () {

            loading.style.display = "none";

            main.style.display = "flex";

        }, 1000);

    }

}, 35);


// ======================================
// ENTER DATABASE
// ======================================

enterBtn.onclick = function () {

    main.style.display = "none";

    dashboard.style.display = "block";

};


// ======================================
// OPEN CASE
// ======================================

openButtons.forEach(function (btn, index) {

    btn.onclick = function () {

        dashboard.style.display = "none";

        caseFile.style.display = "block";

        if (index === 0) {

            suspectName.innerHTML = "👤 CHHOTE MIYA";

        } else {

            suspectName.innerHTML = "👤 BADE MIYA";

        }

    };

});


// ======================================
// BACK BUTTON
// ======================================

backBtn.onclick = function () {

    caseFile.style.display = "none";

    dashboard.style.display = "block";

};