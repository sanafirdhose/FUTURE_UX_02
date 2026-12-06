# Design Rationale: Naturals Unisex Salon Appointment Booking

## 1. Business and problem

Naturals Unisex Salon in Arumbakkam, Chennai offers hair, massage and spa services for men and women. Public listings show the salon already takes bookings by phone and online, so this prototype does not assume the salon has no booking system.

For a busy salon, the common booking problems are missed calls, unclear prices, and not knowing which time slots are free. This prototype tries to reduce those problems. These points come from public information, not from an interview with the salon.

## 2. Target users

- **Men and women in Arumbakkam and nearby areas** who want a haircut, hair service, massage or spa and prefer to book on their phone.
- **Busy working people** who book during a short break and don't want to call.
- **Customers who want to see prices first**, before deciding whether to call or visit.

## 3. Booking flow logic

The booking order is:

**Service → Date & Time → Your Details → Review → Confirmation**

**Why this order:**
- The customer first decides what they want, then when they want it.
- Personal details come after the slot is chosen. Asking for name and phone before the customer knows whether a slot is free can make them leave the form.
- The review step lets the customer check and correct everything before submitting.

The flow uses separate steps, a progress indicator ("Step 2 of 4"), Back buttons, and Edit links on the review page. An earlier version asked for details before date and time. I changed the order so the customer chooses a slot before sharing personal information.

## 4. Screen-by-screen decisions

**Home:** A hero image, the salon name, and a Book Now button both at the top right and in the hero. The page has one main action, and a View Services link for customers who want to browse first.

**Services:** Men's and women's services sit in two columns, so customers can compare prices side by side. Each item shows its price in rupees.

**Service selection:** Each service is a card with a small photo, name and price. Men's and women's services are grouped separately, and the selected card is highlighted in amber. Hair treatments are not included in this version.

**Date and time:** Seven date chips cover the next week. Time slots appear in a table with a Status column, so availability is written as text ("Available" or "Unavailable") and not shown by colour alone. A table is easier to scan on a phone than a grid of small chips.

**Your details:** Only name and phone number are required. Email and the message box are optional. Error messages appear under the field that needs fixing.

**Review:** All details appear on one page, with an Edit button for each section, so the customer can return to any step without starting over.

**Confirmation:** The page shows a reference number, the appointment details, the salon address, a phone number and email to contact the salon, and an Add to Calendar button that downloads a calendar file.

## 5. Real-world considerations

- **Double booking:** Slots that are already booked appear as "Unavailable". In this prototype these are demo data only.
- **Past times:** On the current day, slots that have already passed are marked "Unavailable".
- **Phone validation:** The phone number must be 10 digits and start with 6, 7, 8 or 9, which matches Indian mobile numbers.
- **Request, not confirmation:** The app says "Your request has been received". The confirmation page asks the customer to contact the salon to confirm availability, because only the salon can confirm a real appointment.
- **Opening hours:** Shown as Monday to Saturday, 10:00 AM to 9:00 PM, from the public listing.
- **Calendar:** The .ics download helps the customer remember the appointment.

## 6. How the design improves user experience

- **Clear hierarchy:** Each screen has one main button, in amber. Headings use mocha brown.
- **Prices first:** Showing prices on the services page before booking reduces surprise at the salon.
- **Progress and editing:** The progress indicator and Edit links show where the customer is and let them fix mistakes quickly.
- **Clear next step:** The confirmation page shows how to reach the salon, so the customer knows what to do next.

## 7. Requirements mapped to screens

| Requirement | Where it appears | Why this approach |
|---|---|---|
| Onboarding or login | Home (no login) | A first booking doesn't need an account, so there is less friction. |
| Service selection | Step 1: Service | Cards with photo and price, grouped by men's and women's. |
| Staff or specialist selection (optional) | Not included | The public listing doesn't confirm customers choose specific staff, so the flow stays simpler. |
| Date and time slot booking | Step 2: Date & Time | Seven-day date chips and a status table for time slots. |
| Appointment confirmation | Confirmation screen | Reference number, details, contact information, and calendar download. |
| Clear navigation and back flow | Top navigation, Back buttons, Edit links | Customers can move between steps and change details. |
| Touch-friendly and accessible | All screens | Buttons are 40–50 px tall, body text is 16 px, inputs have labels, and keyboard focus is visible. |

## 8. Limitations and next steps

- **No owner interview:** Services, prices, opening hours, phone number and email come from public listings and need to be confirmed with the salon.
- **Brand colours:** Mocha brown, champagne gold and burnt amber are design choices. They are not confirmed as the salon's brand colours.
- **Images:** All images are AI-generated for illustration only. They are not photos of Naturals Unisex Salon, its staff or its products.
- **Demo data:** Time slots and unavailable slots are sample data. A real version would need the salon's booking system.
- **No account:** Customers cannot see booking history. This was an optional feature and was not included.

**Next steps:** Test the booking flow with five or more people, confirm details with the salon, and add staff selection if the salon confirms that customers choose their stylist.

## 9. Image disclosure

All images in this project were generated with ChatGPT for illustration only.
