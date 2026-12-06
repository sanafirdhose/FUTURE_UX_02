// NATURALS SALON - APPOINTMENT BOOKING
// Future Interns UI/UX Task 2

let selectedService = "", selectedDate = "", selectedTime = "", preferredPeriod = "";
let customerName = "", customerPhone = "", customerEmail = "";
let bookingReference = "", currentStep = 1, bookingSubmitted = false;

// Demo slots. Replace with real branch hours after confirmation.
const timeSlots = [
    "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM",
    "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM"
];

// Demo only. Keys are days from today (0 = today). Not real booking data.
const bookedSlots = { 1: ["11:00 AM"], 2: ["02:00 PM"], 4: ["04:00 PM"], 5: ["12:00 PM"] };


// ===== SCREENS AND NAVIGATION =====

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
    document.querySelectorAll(".nav-links a").forEach(a =>
        a.classList.toggle("active", a.dataset.page === screenId)
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function openPage(pageId) {
    if (bookingSubmitted) goHome();
    showScreen(pageId);
}

function startBooking() {
    openPage("contactScreen");
    goToStep(1);
}


// ===== SELECTION HELPERS =====

function markSelected(selector, button) {
    document.querySelectorAll(selector).forEach(el => {
        el.classList.remove("selected");
        el.setAttribute("aria-pressed", "false");
    });
    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");
}


// ===== STEP 1: SERVICE AND TIME OF DAY =====

function selectService(button, serviceName) {
    if (bookingSubmitted) return;
    markSelected(".service-card", button);
    selectedService = serviceName;
    document.getElementById("serviceContinue").disabled = false;
    document.getElementById("serviceError").textContent = "";
}

function selectPeriod(button, period) {
    if (bookingSubmitted) return;
    markSelected(".period-chip", button);
    preferredPeriod = period;
}


// ===== STEP 3: DATE AND TIME =====

function getLocalDate(date) {
    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");
}

function daysFromToday(dateValue) {
    const [y, m, d] = dateValue.split("-").map(Number);
    const t = new Date();
    return Math.round(
        (Date.UTC(y, m - 1, d) - Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())) / 86400000
    );
}

function renderDateGrid() {
    const grid = document.getElementById("dateGrid");
    grid.innerHTML = "";

    for (let i = 0; i < 7; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);

        const value = getLocalDate(date);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "date-chip";
        btn.setAttribute("aria-pressed", "false");
        btn.innerHTML =
            `<span>${date.toLocaleDateString("en-IN", { weekday: "short" })}</span>` +
            `<strong>${date.getDate()}</strong>` +
            `<small>${date.toLocaleDateString("en-IN", { month: "short" })}</small>`;

        btn.addEventListener("click", () => selectDate(value, btn));
        grid.appendChild(btn);
    }

    renderTimeGrid();
}

function selectDate(value, button) {
    if (bookingSubmitted) return;
    selectedDate = value;
    selectedTime = "";
    markSelected(".date-chip", button);
    document.getElementById("dateError").textContent = "";
    renderTimeGrid();
}

// True if the slot has already passed today.
function isPastSlot(dateValue, time) {
    const now = new Date();
    if (dateValue !== getLocalDate(now)) return false;

    const [, h, m, period] = time.match(/^(\d{1,2}):(\d{2})\s(AM|PM)$/);
    const hour = (Number(h) % 12) + (period === "PM" ? 12 : 0);
    return hour * 60 + Number(m) <= now.getHours() * 60 + now.getMinutes();
}

function renderTimeGrid() {
    const container = document.getElementById("timeGrid");
    container.innerHTML = "";

    const day = selectedDate ? daysFromToday(selectedDate) : -1;

    const table = document.createElement("table");
    table.className = "slot-table";
    table.innerHTML =
        '<thead><tr><th scope="col">Time</th><th scope="col">Status</th></tr></thead>';

    const body = document.createElement("tbody");

    timeSlots.forEach(time => {

        const unavailable = !!selectedDate && (
            isPastSlot(selectedDate, time) ||
            (day >= 0 && (bookedSlots[day] || []).includes(time))
        );

        const isSelected = selectedTime === time && !unavailable;

        let status = "Available";
        if (!selectedDate) status = "Select a date first";
        else if (unavailable) status = "Unavailable";

        const row = document.createElement("tr");
        row.className = "slot-row" +
            (unavailable ? " unavailable" : "") +
            (isSelected ? " selected" : "");
        row.setAttribute("aria-pressed", String(isSelected));
        row.innerHTML = `<td>${time}</td><td>${status}</td>`;

        if (selectedDate && !unavailable) {
            row.tabIndex = 0;
            row.addEventListener("click", () => selectTime(row, time));
            row.addEventListener("keydown", e => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectTime(row, time);
                }
            });
        }

        body.appendChild(row);
    });

    table.appendChild(body);
    container.appendChild(table);
}
}

function selectTime(row, time) {

    if (bookingSubmitted || !selectedDate) return;

    selectedTime = time;
    markSelected(".slot-row", row);
    document.getElementById("dateError").textContent = "";
}

// ===== STEP 2: DETAILS VALIDATION =====

function validateDetails() {
    const fields = [
        {
            input: "customerName", error: "nameError",
            ok: v => v.length >= 2,
            msg: "Please enter your full name (at least 2 letters)."
        },
        {
            input: "phone", error: "phoneError",
            ok: v => /^[6-9][0-9]{9}$/.test(v),
            msg: "Please enter a valid 10-digit mobile number."
        },
        {
            input: "email", error: "emailError",
            ok: v => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
            msg: "Please enter a valid email address."
        }
    ];

    let valid = true;
    let firstInvalid = null;

    fields.forEach(f => {
        const el = document.getElementById(f.input);
        const value = el.value.trim();
        const ok = f.ok(value);

        document.getElementById(f.error).textContent = ok ? "" : f.msg;
        el.setAttribute("aria-invalid", String(!ok));

        if (!ok) {
            valid = false;
            firstInvalid = firstInvalid || el;
        }
    });

    if (!valid) {
        firstInvalid.focus();
        return false;
    }

    customerName = document.getElementById("customerName").value.trim();
    customerPhone = document.getElementById("phone").value.trim();
    customerEmail = document.getElementById("email").value.trim();
    return true;
}


// ===== STEP HANDLING =====

function goToStep(stepNumber) {
    if (bookingSubmitted) return;

    // Step 2 onwards needs a service
    if (stepNumber > 1 && !selectedService) {
        document.getElementById("serviceError").textContent =
            "Please select a service before continuing.";
        return;
    }

    // Step 3 onwards needs valid contact details
    if (stepNumber > 2 && !validateDetails()) {
        return;
    }

    // Step 4 onwards needs a date and time slot
    if (stepNumber > 3 && (!selectedDate || !selectedTime)) {
        document.getElementById("dateError").textContent =
            "Please select both a date and a time slot.";
        return;
    }

    if (stepNumber === 4) {
        fillSummary();
    }

    currentStep = stepNumber;

    document.querySelectorAll(".booking-step").forEach(s => s.classList.remove("active"));
    document.getElementById("step" + stepNumber).classList.add("active");

    document.getElementById("stepLabel").textContent = `Step ${stepNumber} of 4`;
    document.getElementById("progressFill").style.width = `${stepNumber * 25}%`;

    document.getElementById("dateError").textContent = "";
    document.getElementById("serviceError").textContent = "";

    window.scrollTo({ top: 0, behavior: "smooth" });
}


// ===== REVIEW =====

function formatSelectedDate(dateValue) {
    if (!dateValue) return "Not selected";
    return new Date(dateValue + "T00:00:00").toLocaleDateString("en-IN", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
}

function fillSummary() {
   document.getElementById("summaryService").textContent = selectedService;
    document.getElementById("summaryDate").textContent = formatSelectedDate(selectedDate);
    document.getElementById("summaryTime").textContent = selectedTime;
    document.getElementById("summaryName").textContent = customerName;
    document.getElementById("summaryPhone").textContent = customerPhone;
    document.getElementById("summaryEmail").textContent = customerEmail || "Not provided";
}


// ===== SUBMIT =====

function confirmBooking() {
    if (bookingSubmitted) return;

    if (!selectedService || !selectedDate || !selectedTime || !customerName || !customerPhone) {
        document.getElementById("reviewError").textContent =
            "Please check your booking details before submitting.";
        return;
    }

    bookingSubmitted = true;

    const submit = document.querySelector("#step4 .primary-btn");
    submit.disabled = true;
    submit.textContent = "Request Submitted";

    bookingReference = "NAT-" + Math.floor(100000 + Math.random() * 900000);

    document.getElementById("referenceNumber").textContent = bookingReference;
    document.getElementById("confirmService").textContent =
        "Service: " + selectedService;
    document.getElementById("confirmDate").textContent =
        "Date: " + formatSelectedDate(selectedDate);
    document.getElementById("confirmTime").textContent = "Time: " + selectedTime;

    showScreen("confirmationScreen");
}


// ===== LEAVING AND RESET =====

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

function goHome() {
    selectedService = "";
    selectedDate = "";
    selectedTime = "";
    preferredPeriod = "";
    customerName = "";
    customerPhone = "";
    customerEmail = "";
    bookingReference = "";
    currentStep = 1;
    bookingSubmitted = false;

    document.getElementById("customerForm").reset();

    document.querySelectorAll(".service-card, .period-chip, .date-chip, .time-chip").forEach(el => {
        el.classList.remove("selected");
        el.setAttribute("aria-pressed", "false");
    });

    document.getElementById("serviceContinue").disabled = true;
    document.querySelectorAll(".error-message").forEach(e => e.textContent = "");

    const submit = document.querySelector("#step4 .primary-btn");
    submit.disabled = false;
    submit.innerHTML = "Submit Request <span>→</span>";

    renderDateGrid();
    goToStep(1);
    showScreen("homeScreen");
}


// ===== ADD TO CALENDAR (.ics DOWNLOAD) =====

function addToCalendar() {
    if (!bookingSubmitted || !selectedDate || !selectedTime) return;

    const [y, mo, d] = selectedDate.split("-").map(Number);
    const m = selectedTime.match(/^(\d{1,2}):(\d{2})\s(AM|PM)$/);
    if (!m) return;

    let hour = Number(m[1]) % 12;
    if (m[3] === "PM") hour += 12;

    const start = new Date(y, mo - 1, d, hour, Number(m[2]));

    const pad = n => String(n).padStart(2, "0");
    const local = dt =>
        `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}` +
        `T${pad(dt.getHours())}${pad(dt.getMinutes())}00`;

    const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Naturals Salon//Appointment Request//EN",
        "BEGIN:VEVENT",
        `UID:${bookingReference}@naturals-demo`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${local(start)}`,
        "SUMMARY:Naturals Salon Appointment Request",
        `DESCRIPTION:Service: ${selectedService}. Reference: ${bookingReference}. Demo request, not a confirmed booking.`,
        "LOCATION:Naturals Unisex Salon, Arumbakkam, Chennai",
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "Naturals-Appointment.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}


// ===== PAGE LOAD =====

document.addEventListener("DOMContentLoaded", () => {
    renderDateGrid();
    showScreen("homeScreen");
    goToStep(1);
});
