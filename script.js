// ========================================
// NATURALS SALON - APPOINTMENT BOOKING APP
// Future Interns UI/UX Task 2
// ========================================


// 1. BOOKING DATA

let selectedService = "";
let selectedDate = "";
let selectedTime = "";

let customerName = "";
let customerPhone = "";
let customerEmail = "";
let customerMessage = "";

let bookingReference = "";
let currentStep = 1;
let bookingSubmitted = false;


// Demo time slots.
// Replace these with actual branch hours after confirmation.

const timeSlots = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
    "07:00 PM",
    "08:00 PM"
];


// Fixed unavailable slots for demonstration only.
// Keys are days from today (0 = today, 1 = tomorrow, ...).
// These are NOT real salon booking records.

const bookedSlots = {
    1: ["11:00 AM"],
    2: ["02:00 PM"],
    4: ["04:00 PM"],
    5: ["12:00 PM"]
};


// ========================================
// 2. SCREEN SWITCHING
// ========================================

function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    const backButton = document.getElementById("backButton");

    if (backButton) {
        backButton.style.display =
            screenId === "bookingScreen" ? "block" : "none";
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


function startBooking() {

    if (bookingSubmitted) return;

    showScreen("bookingScreen");
    goToStep(1);
}


// Kept for compatibility with older button markup.

function showHome() {
    goHome();
}


// ========================================
// 3. SERVICE SELECTION
// ========================================

function selectService(button, serviceName) {

    if (bookingSubmitted) return;

    document.querySelectorAll(".service-card").forEach(card => {
        card.classList.remove("selected");
        card.setAttribute("aria-pressed", "false");
    });

    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");

    selectedService = serviceName;

    document.getElementById("serviceContinue").disabled = false;

    document.getElementById("serviceError").textContent = "";
}


// ========================================
// 4. DATE GENERATION
// ========================================

function getLocalDate(date) {

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function renderDateGrid() {

    const dateGrid = document.getElementById("dateGrid");

    dateGrid.innerHTML = "";

    const today = new Date();

    for (let i = 0; i < 7; i++) {

        const date = new Date(today);
        date.setDate(today.getDate() + i);

        const dateValue = getLocalDate(date);

        const button = document.createElement("button");

        button.type = "button";
        button.className = "date-chip";

        button.innerHTML = `
            <span>${date.toLocaleDateString("en-IN", {
                weekday: "short"
            })}</span>
            <strong>${date.getDate()}</strong>
            <small>${date.toLocaleDateString("en-IN", {
                month: "short"
            })}</small>
        `;

        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", function () {
            selectDate(dateValue, button);
        });

        dateGrid.appendChild(button);
    }

    renderTimeGrid();
}


// ========================================
// 5. DATE SELECTION
// ========================================

function selectDate(dateValue, button) {

    if (bookingSubmitted) return;

    selectedDate = dateValue;

    selectedTime = "";

    document.querySelectorAll(".date-chip").forEach(chip => {
        chip.classList.remove("selected");
        chip.setAttribute("aria-pressed", "false");
    });

    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");

    document.getElementById("dateError").textContent = "";

    renderTimeGrid();
}


// ========================================
// 6. TIME SLOT GENERATION
// ========================================

// True if the slot is earlier than the current time on the selected day.

function isPastSlot(dateValue, time) {

    if (!dateValue) return false;

    const now = new Date();

    if (dateValue !== getLocalDate(now)) return false;

    const [, h, m, period] = time.match(/^(\d{1,2}):(\d{2})\s(AM|PM)$/);

    const hour = (Number(h) % 12) + (period === "PM" ? 12 : 0);

    return hour * 60 + Number(m) <= now.getHours() * 60 + now.getMinutes();
}


function renderTimeGrid() {

    const timeGrid = document.getElementById("timeGrid");

    timeGrid.innerHTML = "";

    timeSlots.forEach(time => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "time-chip";
        button.textContent = time;

        const selectedDay = selectedDate
            ? new Date(selectedDate + "T00:00:00")
            : null;

        const today = new Date();

        const dayDifference = selectedDay
            ? Math.round(
                (Date.UTC(
                    selectedDay.getFullYear(),
                    selectedDay.getMonth(),
                    selectedDay.getDate()
                ) -
                Date.UTC(
                    today.getFullYear(),
                    today.getMonth(),
                    today.getDate()
                )) / 86400000
            )
            : -1;

        const unavailable =
            isPastSlot(selectedDate, time) ||
            (dayDifference >= 0 &&
            (bookedSlots[dayDifference] || []).includes(time));

        if (!selectedDate) {

            button.disabled = true;
            button.title = "Select a date first";

        } else if (unavailable) {

            button.disabled = true;
            button.classList.add("unavailable");
            button.textContent = time + " · Unavailable";
            button.title = "Unavailable in this demo";

        } else {

            button.addEventListener("click", function () {
                selectTime(button, time);
            });

        }

        if (selectedTime === time && !unavailable) {

            button.classList.add("selected");
            button.setAttribute("aria-pressed", "true");

        } else {

            button.setAttribute("aria-pressed", "false");

        }

        timeGrid.appendChild(button);
    });
}


// ========================================
// 7. TIME SELECTION
// ========================================

function selectTime(button, time) {

    if (bookingSubmitted || !selectedDate) return;

    selectedTime = time;

    document.querySelectorAll(".time-chip").forEach(chip => {
        chip.classList.remove("selected");
        chip.setAttribute("aria-pressed", "false");
    });

    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");

    document.getElementById("dateError").textContent = "";
}


// ========================================
// 8. FORM VALIDATION
// ========================================

function validateDetails() {

    let valid = true;

    const nameInput = document.getElementById("customerName");
    const phoneInput = document.getElementById("phone");
    const emailInput = document.getElementById("email");

    const nameError = document.getElementById("nameError");
    const phoneError = document.getElementById("phoneError");
    const emailError = document.getElementById("emailError");

    // Clear previous errors

    nameError.textContent = "";
    phoneError.textContent = "";
    emailError.textContent = "";

    nameInput.removeAttribute("aria-invalid");
    phoneInput.removeAttribute("aria-invalid");
    emailInput.removeAttribute("aria-invalid");

    // Validate name

    const name = nameInput.value.trim();

    if (name.length < 2) {

        nameError.textContent =
            "Please enter your full name (at least 2 letters).";

        nameInput.setAttribute("aria-invalid", "true");

        valid = false;
    }

    // Validate phone number (Indian mobile: starts with 6, 7, 8 or 9)

    const phone = phoneInput.value.trim();

    if (!/^[6-9][0-9]{9}$/.test(phone)) {

        phoneError.textContent =
            "Please enter a valid 10-digit mobile number.";

        phoneInput.setAttribute("aria-invalid", "true");

        valid = false;
    }

    // Validate optional email

    const email = emailInput.value.trim();

    if (
        email !== "" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {

        emailError.textContent =
            "Please enter a valid email address.";

        emailInput.setAttribute("aria-invalid", "true");

        valid = false;
    }

    if (!valid) {

        const firstInvalid = document.querySelector(
            '[aria-invalid="true"]'
        );

        if (firstInvalid) {
            firstInvalid.focus();
        }

        return false;
    }

    // Save valid customer details

    customerName = name;
    customerPhone = phone;
    customerEmail = email;
    customerMessage =
        document.getElementById("message").value.trim();

    return true;
}


// ========================================
// 9. STEP HANDLING
// ========================================

function goToStep(stepNumber) {

    if (bookingSubmitted) return;

    // Check service before moving to Step 2

    if (stepNumber > 1 && !selectedService) {

        document.getElementById("serviceError").textContent =
            "Please select a service before continuing.";

        return;
    }

    // Check date and time before moving to Step 3

    if (stepNumber > 2) {

        if (!selectedDate || !selectedTime) {

            document.getElementById("dateError").textContent =
                "Please select both a date and a time slot.";

            return;
        }
    }

    // Check customer information before moving to Step 4

    if (stepNumber === 4) {

        if (!validateDetails()) {
            return;
        }

        fillSummary();
    }

    // Update visible step

    currentStep = stepNumber;

    document.querySelectorAll(".booking-step").forEach(step => {
        step.classList.remove("active");
    });

    document.getElementById("step" + stepNumber)
        .classList.add("active");

    // Update progress label

    document.getElementById("stepLabel").textContent =
        `Step ${stepNumber} of 4`;

    // Update progress bar

    document.getElementById("progressFill").style.width =
        `${stepNumber * 25}%`;

    document.getElementById("dateError").textContent = "";
    document.getElementById("serviceError").textContent = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ========================================
// 10. BOOKING SUMMARY
// ========================================

function formatSelectedDate(dateValue) {

    if (!dateValue) return "Not selected";

    const date = new Date(dateValue + "T00:00:00");

    return date.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


function fillSummary() {

    document.getElementById("summaryService").textContent =
        selectedService;

    document.getElementById("summaryDate").textContent =
        formatSelectedDate(selectedDate);

    document.getElementById("summaryTime").textContent =
        selectedTime;

    document.getElementById("summaryName").textContent =
        customerName;

    document.getElementById("summaryPhone").textContent =
        customerPhone;

    document.getElementById("summaryEmail").textContent =
        customerEmail || "Not provided";
}


// ========================================
// 11. CONFIRM BOOKING REQUEST
// ========================================

function confirmBooking() {

    if (bookingSubmitted) return;

    // Final safety validation

    if (
        !selectedService ||
        !selectedDate ||
        !selectedTime ||
        !customerName ||
        !customerPhone
    ) {

        document.getElementById("reviewError").textContent =
            "Please check your booking details before submitting.";

        return;
    }

    // Prevent duplicate submission

    bookingSubmitted = true;

    const submitButton = document.querySelector(
        "#step4 .primary-btn"
    );

    submitButton.disabled = true;
    submitButton.textContent = "Request Submitted";

    // Generate unique reference number

    const randomNumber = Math.floor(
        100000 + Math.random() * 900000
    );

    bookingReference = "NAT-" + randomNumber;

    // Fill confirmation details

    document.getElementById("referenceNumber").textContent =
        bookingReference;

    document.getElementById("confirmService").textContent =
        "Service: " + selectedService;

    document.getElementById("confirmDate").textContent =
        "Date: " + formatSelectedDate(selectedDate);

    document.getElementById("confirmTime").textContent =
        "Time: " + selectedTime;

    // Show confirmation screen

    showScreen("confirmationScreen");
}


// ========================================
// 12. BACK NAVIGATION
// ========================================

function goBack() {

    if (bookingSubmitted) return;

    if (currentStep === 1) {

        showScreen("welcomeScreen");

    } else {

        goToStep(currentStep - 1);

    }
}


// ========================================
// 13. LOGO CLICK (WITH CONFIRMATION)
// ========================================

function confirmLeave(event) {

    event.preventDefault();

    if (
        !bookingSubmitted &&
        selectedService &&
        !confirm("Leave this booking? Your choices will be cleared.")
    ) {
        return;
    }

    goHome();
}


// ========================================
// 14. RESET AND HOME
// ========================================

function goHome() {

    // Reset booking data

    selectedService = "";
    selectedDate = "";
    selectedTime = "";

    customerName = "";
    customerPhone = "";
    customerEmail = "";
    customerMessage = "";

    bookingReference = "";

    currentStep = 1;
    bookingSubmitted = false;

    // Reset form

    const form = document.getElementById("customerForm");

    if (form) {
        form.reset();
    }

    // Reset service selections

    document.querySelectorAll(".service-card").forEach(card => {
        card.classList.remove("selected");
        card.setAttribute("aria-pressed", "false");
    });

    // Disable Continue button

    document.getElementById("serviceContinue").disabled = true;

    // Clear errors

    document.querySelectorAll(".error-message").forEach(error => {
        error.textContent = "";
    });

    // Reset submit button

    const submitButton = document.querySelector(
        "#step4 .primary-btn"
    );

    submitButton.disabled = false;
    submitButton.textContent = "Submit Request";

    // Reset date and time

    renderDateGrid();

    // Return to Step 1

    goToStep(1);

    // Return to Welcome screen

    showScreen("welcomeScreen");
}


// ========================================
// 15. ADD TO CALENDAR (.ICS DOWNLOAD)
// ========================================

function addToCalendar() {

    if (!bookingSubmitted || !selectedDate || !selectedTime) {
        return;
    }

    const [year, month, day] = selectedDate.split("-").map(Number);

    const timeMatch = selectedTime.match(
        /^(\d{1,2}):(\d{2})\s(AM|PM)$/
    );

    if (!timeMatch) return;

    let hour = Number(timeMatch[1]);
    const minute = Number(timeMatch[2]);

    if (timeMatch[3] === "PM" && hour !== 12) {
        hour += 12;
    }

    if (timeMatch[3] === "AM" && hour === 12) {
        hour = 0;
    }

    const appointmentDate = new Date(
        year, month - 1, day, hour, minute
    );

    // Local time without timezone suffix (floating time)

    function toICSDate(date) {

        return (
            date.getFullYear() +
            String(date.getMonth() + 1).padStart(2, "0") +
            String(date.getDate()).padStart(2, "0") +
            "T" +
            String(date.getHours()).padStart(2, "0") +
            String(date.getMinutes()).padStart(2, "0") +
            "00"
        );
    }

    // UTC timestamp for DTSTAMP

    const dtStamp =
        new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const eventText = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Naturals Salon//Appointment Request//EN",
        "BEGIN:VEVENT",
        "UID:" + bookingReference + "@naturals-demo",
        "DTSTAMP:" + dtStamp,
        "DTSTART:" + toICSDate(appointmentDate),
        "SUMMARY:Naturals Salon Appointment Request",
        "DESCRIPTION:Service: " + selectedService +
            ". Reference: " + bookingReference +
            ". This is a demo request, not a confirmed booking.",
        "LOCATION:Naturals Unisex Salon, Arumbakkam, Chennai",
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob(
        [eventText],
        { type: "text/calendar;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);

    const downloadLink = document.createElement("a");

    downloadLink.href = url;
    downloadLink.download = "Naturals-Appointment.ics";

    document.body.appendChild(downloadLink);

    downloadLink.click();

    downloadLink.remove();

    URL.revokeObjectURL(url);
}


// ========================================
// 16. PAGE INITIALIZATION
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // Generate date and time chips

    renderDateGrid();

    // Welcome screen only on initial load

    showScreen("welcomeScreen");

    // Ensure booking steps start at Step 1

    goToStep(1);

});
