
/* ==========================================
   NATURALS SALON - ELEGANT GREEN DESIGN
   Future Interns UI/UX Task 2
========================================== */

:root {
    --green: #254d3b;
    --green-dark: #183728;
    --green-soft: #eaf1eb;
    --sage: #819985;
    --cream: #f8f8f2;
    --ivory: #fffefa;
    --text: #29332d;
    --muted: #707a72;
    --line: #e1e7df;
    --gold: #a38b5d;
    --error: #b42318;
}

/* RESET */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: "DM Sans", Arial, sans-serif;
    background: var(--cream);
    color: var(--text);
    font-size: 16px;
    line-height: 1.65;
}

button,
input,
textarea {
    font: inherit;
}

button {
    cursor: pointer;
}

img {
    max-width: 100%;
    display: block;
}

/* NAVIGATION */
.navbar {
    min-height: 82px;
    padding: 12px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--ivory);
    border-bottom: 1px solid var(--line);
    position: relative;
    z-index: 2;
}

.logo {
    color: var(--green);
    text-decoration: none;
    font-family: "Playfair Display", Georgia, serif;
    font-size: 30px;
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -1px;
}

.logo span {
    color: var(--gold);
}

.logo small {
    display: block;
    font-family: "DM Sans", sans-serif;
    font-size: 9px;
    letter-spacing: 3px;
    font-weight: 600;
    margin-top: 5px;
}

.branch-label {
    color: var(--muted);
    font-size: 12px;
    letter-spacing: 1.5px;
    font-weight: 600;
}

.back-arrow {
    display: none;
    min-width: 44px;
    min-height: 44px;
    border: 1px solid var(--line);
    border-radius: 50%;
    color: var(--green);
    background: transparent;
    font-size: 22px;
}

/* PAGE LAYOUT */
.container {
    width: min(1120px, calc(100% - 48px));
    margin: 55px auto 75px;
}

.screen {
    display: none;
}

.screen.active {
    display: block;
}

/* TYPOGRAPHY */
.eyebrow {
    color: var(--gold);
    font-size: 12px;
    letter-spacing: 2.5px;
    font-weight: 700;
    margin-bottom: 16px;
}

h1,
h2,
h3 {
    font-family: "Playfair Display", Georgia, serif;
    color: var(--green);
    font-weight: 600;
}

h1 {
    font-size: clamp(42px, 6vw, 68px);
    line-height: 1.12;
    letter-spacing: -1.5px;
    margin-bottom: 22px;
}

h2 {
    font-size: clamp(30px, 4vw, 42px);
    line-height: 1.2;
    margin-bottom: 12px;
}

h3 {
    font-size: 28px;
    line-height: 1.3;
}

h4 {
    color: var(--green);
    font-size: 17px;
    font-weight: 700;
    margin-bottom: 10px;
}

.intro {
    color: var(--muted);
    max-width: 470px;
    margin-bottom: 30px;
    font-size: 17px;
}

.helper-text {
    color: var(--muted);
    font-size: 14px;
    margin: 8px 0 20px;
}

.mini-label {
    display: block;
    color: var(--gold);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.7px;
    margin-bottom: 7px;
}

/* BUTTONS */
.primary-btn,
.secondary-btn {
    min-height: 50px;
    padding: 13px 25px;
    border-radius: 5px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    text-decoration: none;
    transition: background 0.2s ease, transform 0.2s ease;
}

.primary-btn {
    background: var(--green);
    color: white;
    border: 1px solid var(--green);
}

.primary-btn:hover:not(:disabled) {
    background: var(--green-dark);
    transform: translateY(-2px);
}

.primary-btn:disabled {
    background: #aebbb0;
    border-color: #aebbb0;
    cursor: not-allowed;
}

.secondary-btn {
    background: transparent;
    color: var(--green);
    border: 1px solid #9bab9e;
}

.secondary-btn:hover {
    background: var(--green-soft);
}

.text-btn {
    display: block;
    margin: 18px auto 0;
    background: none;
    border: none;
    color: var(--green);
    text-decoration: underline;
    font-weight: 700;
    padding: 10px;
}

/* KEYBOARD ACCESSIBILITY */
button:focus-visible,
a:focus-visible,
input:focus-visible,
textarea:focus-visible {
    outline: 3px solid var(--gold);
    outline-offset: 4px;
}

/* WELCOME HERO */
.hero-layout {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    align-items: center;
    gap: 65px;
}

.hero-copy {
    padding: 30px 0;
}

.hero-image-wrap {
    position: relative;
    min-height: 460px;
    border-radius: 170px 170px 8px 8px;
    overflow: hidden;
    background: var(--green-soft);
}

.hero-image {
    width: 100%;
    height: 100%;
    min-height: 460px;
    object-fit: cover;
    object-position: center;
}

.image-caption {
    position: absolute;
    left: 22px;
    right: 22px;
    bottom: 22px;
    padding: 18px 20px;
    background: rgba(255, 254, 250, 0.94);
    border-radius: 5px;
}

.image-caption span {
    display: block;
    color: var(--gold);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 2px;
}

.image-caption strong {
    display: block;
    color: var(--green);
    font-family: "Playfair Display", Georgia, serif;
    font-size: 18px;
    margin-top: 4px;
}

.hero-note {
    color: var(--muted);
    font-size: 13px;
    margin-top: 22px;
}

.hero-note span {
    color: var(--gold);
    margin-right: 7px;
}

.welcome-bottom {
    margin-top: 65px;
    padding: 27px 0;
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
}

.welcome-bottom > div {
    padding: 5px 22px;
    border-right: 1px solid var(--line);
}

.welcome-bottom > div:first-child {
    padding-left: 0;
}

.welcome-bottom > div:last-child {
    border-right: none;
}

.welcome-bottom strong {
    display: block;
    color: var(--green);
    font-size: 16px;
}

.welcome-bottom p {
    color: var(--muted);
    font-size: 13px;
    margin-top: 4px;
}

/* BOOKING HEADER */
.booking-heading {
    max-width: 720px;
    margin: 0 auto 30px;
    text-align: center;
}

.step-label {
    color: var(--muted);
    font-size: 13px;
    font-weight: 600;
    margin-top: 16px;
}

.progress-track {
    width: 100%;
    max-width: 720px;
    height: 5px;
    background: #e5eae3;
    border-radius: 20px;
    overflow: hidden;
    margin: 0 auto 45px;
}

.progress-fill {
    width: 25%;
    height: 100%;
    background: var(--green);
    border-radius: 20px;
    transition: width 0.3s ease;
}

/* BOOKING STEPS */
.booking-step {
    display: none;
    max-width: 760px;
    margin: 0 auto;
}

.booking-step.active {
    display: block;
}

.section-intro {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 30px;
}

.section-intro .helper-text {
    margin-bottom: 0;
}

.section-symbol {
    width: 62px;
    height: 62px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--green-soft);
    color: var(--green);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 27px;
}

/* SERVICE CARDS */
.service-group {
    margin: 30px 0;
}

.service-group h4 {
    padding-bottom: 10px;
    border-bottom: 1px solid var(--line);
    margin-bottom: 12px;
}

.service-card {
    width: 100%;
    min-height: 83px;
    padding: 15px 19px;
    margin-bottom: 11px;
    border: 1px solid var(--line);
    border-radius: 7px;
    background: var(--ivory);
    color: var(--text);
    display: flex;
    align-items: center;
    gap: 17px;
    text-align: left;
    transition: border 0.2s ease, background 0.2s ease;
}

.service-card:hover {
    border-color: var(--sage);
    background: #fbfcf8;
}

.service-card.selected {
    border: 1.5px solid var(--green);
    background: var(--green-soft);
    box-shadow: inset 0 0 0 1px var(--green);
}

.service-icon {
    width: 49px;
    height: 49px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: #f0f3ec;
    color: var(--green);
    font-size: 23px;
}

.service-info {
    flex: 1;
}

.service-info strong {
    display: block;
    color: var(--green);
    font-size: 16px;
}

.service-info small {
    display: block;
    color: var(--muted);
    font-size: 13px;
    margin-top: 3px;
}

.service-arrow {
    color: var(--sage);
    font-size: 20px;
}

.error-message {
    color: var(--error);
    font-size: 14px;
    margin-top: 7px;
}

.error-message:empty {
    display: none;
}

.button-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
    margin-top: 30px;
}

.button-row-end {
    justify-content: flex-end;
}

/* DATE AND TIME */
.selection-panel {
    padding: 25px;
    margin: 22px 0;
    background: var(--ivory);
    border: 1px solid var(--line);
    border-radius: 8px;
}

.date-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 9px;
    margin-top: 18px;
}

.date-chip {
    min-width: 0;
    min-height: 85px;
    padding: 10px 5px;
    border: 1px solid var(--line);
    border-radius: 6px;
    background: white;
    color: var(--text);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
}

.date-chip span,
.date-chip small {
    color: var(--muted);
    font-size: 12px;
}

.date-chip strong {
    color: var(--green);
    font-size: 20px;
}

.date-chip:hover {
    border-color: var(--green);
}

.date-chip.selected {
    background: var(--green);
    border-color: var(--green);
    color: white;
}

.date-chip.selected span,
.date-chip.selected small,
.date-chip.selected strong {
    color: white;
}

.time-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
    margin-top: 18px;
}

.time-chip {
    min-height: 48px;
    padding: 10px;
    border: 1px solid var(--line);
    border-radius: 5px;
    background: white;
    color: var(--text);
    font-size: 14px;
}

.time-chip:hover {
    border-color: var(--green);
}

.time-chip.selected {
    background: var(--green);
    color: white;
    border-color: var(--green);
}

.time-chip:disabled:not(.unavailable) {
    background: #f2f3ef;
    color: #8a918a;
    cursor: not-allowed;
}

.time-chip.unavailable {
    background: #eeeeea;
    color: #777d74;
    border-color: #e1e1dc;
    cursor: not-allowed;
}

.slot-note {
    color: var(--muted);
    font-size: 13px;
    margin: 15px 0;
}

/* CUSTOMER FORM */
.form-panel {
    background: var(--ivory);
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: clamp(20px, 4vw, 36px);
}

form {
    margin-top: 5px;
}

form label {
    display: block;
    color: var(--green);
    font-size: 14px;
    font-weight: 700;
    margin: 19px 0 7px;
}

form label span {
    color: var(--muted);
    font-weight: 400;
}

form input,
form textarea {
    display: block;
    width: 100%;
    min-height: 50px;
    padding: 13px 14px;
    border: 1px solid #d7ded6;
    border-radius: 5px;
    background: white;
    color: var(--text);
}

form textarea {
    min-height: 110px;
    resize: vertical;
}

form input::placeholder,
form textarea::placeholder {
    color: #929a92;
}

form input:focus,
form textarea:focus {
    outline: 2px solid #c9d8ca;
    border-color: var(--green);
}

form [aria-invalid="true"] {
    border-color: var(--error);
}

/* SUMMARY */
.summary-card {
    padding: clamp(20px, 4vw, 32px);
    margin: 22px 0;
    background: var(--ivory);
    border: 1px solid var(--line);
    border-radius: 8px;
}

.summary-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    margin: 12px 0 8px;
}

.summary-heading h4 {
    margin: 0;
}

.summary-card p {
    margin: 7px 0;
    overflow-wrap: anywhere;
    color: var(--muted);
}

.edit-btn {
    padding: 8px 12px;
    color: var(--green);
    background: transparent;
    border: 1px solid var(--line);
    border-radius: 4px;
    font-weight: 700;
    font-size: 13px;
}

.edit-btn:hover {
    background: var(--green-soft);
}

hr {
    border: 0;
    border-top: 1px solid var(--line);
    margin: 20px 0;
}

.notice-panel {
    padding: 15px 18px;
    background: var(--green-soft);
    border-left: 3px solid var(--sage);
    color: var(--green);
    font-size: 14px;
    border-radius: 3px;
}

/* CONFIRMATION */
.confirmation-card {
    max-width: 720px;
    margin: 0 auto;
    padding: clamp(24px, 5vw, 55px);
    text-align: center;
    background: var(--ivory);
    border: 1px solid var(--line);
    border-radius: 10px;
}

.success-icon {
    width: 76px;
    height: 76px;
    margin: 0 auto 24px;
    border-radius: 50%;
    background: var(--green-soft);
    color: var(--green);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 35px;
}

.confirmation-card h2 {
    max-width: 500px;
    margin: 0 auto 15px;
}

.confirmation-intro {
    max-width: 520px;
    margin: 0 auto 25px;
    color: var(--muted);
}

.reference-box {
    padding: 20px;
    margin: 25px 0;
    border: 1px dashed #9eae9f;
    border-radius: 7px;
    background: var(--green-soft);
}

.reference-box h3 {
    font-family: "DM Sans", sans-serif;
    font-size: 24px;
    letter-spacing: 1px;
    margin-top: 5px;
}

.confirmation-details {
    text-align: left;
}

.confirmation-details h4 {
    margin-top: 15px;
}

.confirmation-details h4:first-child {
    margin-top: 0;
}

.confirmation-card > .primary-btn {
    width: 100%;
    max-width: 300px;
}

/* FOOTER */
.footer {
    padding: 35px 20px;
    background: #edf2eb;
    border-top: 1px solid var(--line);
    text-align: center;
    color: var(--muted);
    font-size: 13px;
}

.footer-logo {
    display: inline-block;
    color: var(--green);
    font-family: "Playfair Display", Georgia, serif;
    font-size: 26px;
    font-weight: 700;
    text-decoration: none;
    margin-bottom: 7px;
}

.footer p {
    margin: 4px 0;
}

/* TABLET */
@media (max-width: 850px) {
    .hero-layout {
        gap: 35px;
    }

    .hero-image-wrap,
    .hero-image {
        min-height: 390px;
    }

    .date-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }
}

/* MOBILE */
@media (max-width: 600px) {
    .navbar {
        min-height: 72px;
        padding: 10px 18px;
    }

    .logo {
        font-size: 25px;
    }

    .branch-label {
        max-width: 125px;
        text-align: right;
        font-size: 10px;
        letter-spacing: 1px;
    }

    .container {
        width: calc(100% - 30px);
        margin: 30px auto 45px;
    }

    .hero-layout {
        grid-template-columns: 1fr;
        gap: 25px;
    }

    .hero-copy {
        padding: 15px 0 0;
    }

    h1 {
        font-size: 43px;
    }

    .intro {
        font-size: 16px;
    }

    .hero-image-wrap {
        min-height: 300px;
        border-radius: 120px 120px 7px 7px;
    }

    .hero-image {
        min-height: 300px;
    }

    .welcome-bottom {
        grid-template-columns: 1fr;
        gap: 18px;
        margin-top: 35px;
    }

    .welcome-bottom > div {
        border-right: none;
        border-bottom: 1px solid var(--line);
        padding: 0 0 16px;
    }

    .welcome-bottom > div:last-child {
        border-bottom: none;
        padding-bottom: 0;
    }

    .booking-heading {
        margin-bottom: 25px;
    }

    .progress-track {
        margin-bottom: 30px;
    }

    .section-intro {
        align-items: flex-start;
    }

    .section-symbol {
        width: 48px;
        height: 48px;
        font-size: 22px;
    }

    .date-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .time-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .selection-panel {
        padding: 17px;
    }

    .service-card {
        padding: 13px;
        gap: 11px;
    }

    .service-info small {
        font-size: 12px;
    }

    .button-row {
        flex-direction: column;
        align-items: stretch;
    }

    .button-row button {
        width: 100%;
    }

    .button-row-end {
        align-items: stretch;
    }

    .confirmation-card {
        padding: 25px 18px;
    }
}

/* REDUCED MOTION */
@media (prefers-reduced-motion: reduce) {
    html {
        scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
        transition: none !important;
    }
}
