// ------------------------seat selection------------------------
// Open seat modal on clicking seat input for a specific passenger
function openSeatModal(passengerId) {
    const seatModal = document.getElementById("seat-modal");
    seatModal.style.display = "block";

    // Clear previous event listeners to prevent overlap
    const seatButtons = seatModal.querySelectorAll(".seat");
    seatButtons.forEach(button => {
        button.onclick = function() {
            // Assign the selected seat to the specific passenger's seat input
            document.getElementById(`seat-${passengerId}`).value = button.textContent;
            seatModal.style.display = "none";
        };
    });
}

// Close modals on clicking 'X' or outside the modal
document.querySelectorAll(".close").forEach(function(closeButton) {
    closeButton.addEventListener("click", function() {
        document.getElementById("seat-modal").style.display = "none";
        document.getElementById("payment-modal").style.display = "none";
    });
});

// Close modals if user clicks anywhere outside them
window.onclick = function(event) {
    if (event.target == document.getElementById("seat-modal")) {
        document.getElementById("seat-modal").style.display = "none";
    }
    if (event.target == document.getElementById("payment-modal")) {
        document.getElementById("payment-modal").style.display = "none";

    }
};


// Show appropriate payment box based on selection
function showPaymentBox() {
    let paymentSelect = document.getElementById("payment-select").value;
    document.querySelectorAll(".payment").forEach(box => box.style.display = "none");
    document.getElementById("payment-modal").style.display = "block";
    document.getElementById(`${paymentSelect}-box`).style.display = "block";
}


let passengerCount = 1;

function addPassenger() {
    passengerCount++;

    const passengerContainer = document.getElementById("passenger-container");

    // Create a new passenger div with a unique seat input ID
    const newPassengerDiv = document.createElement("div");
    newPassengerDiv.classList.add("passenger-details");
    newPassengerDiv.innerHTML = `
        <label for="passenger-name-${passengerCount}">Name:</label>
        <input type="text" id="passenger-name-${passengerCount}" name="passenger-name[]">
        <label for="passenger-age-${passengerCount}">Age:</label>
        <input type="number" id="passenger-age-${passengerCount}" name="passenger-age[]" min="1">
        <label for="seat-${passengerCount}">Seat:</label>
        <input type="text" id="seat-${passengerCount}" name="seat[]" readonly onclick="openSeatModal(${passengerCount})">
        <button id="remove-passenger-${passengerCount}" type="button" onclick="removePassenger(this)">Remove</button>
    `;
    passengerContainer.appendChild(newPassengerDiv);
}

function removePassenger(button) {
    button.parentElement.remove();
}


// Validate booking details
function validateBooking() {
    const fromInput = document.getElementById("from-input").value.trim();
    const toInput = document.getElementById("to-input").value.trim();
    const trainInput = document.getElementById("Train-input").value.trim();
    const dateInput = document.getElementById("date-input").value.trim();
    const emailInput = document.getElementById("email-input").value.trim();
    const phoneInput = document.getElementById("phone-input").value.trim();
    const paymentSelect = document.getElementById("payment-select").value;

    // Check if all basic details are filled
    if (!fromInput || !toInput || !trainInput || !dateInput || !emailInput || !phoneInput) {
        alert("Please fill all travel details, seat, and contact information.");
        return false;
    }

    // Check if all passenger details, including seat selections, are filled
    let allDetailsFilled = true;
    document.querySelectorAll(".passenger-details").forEach(passenger => {
        const name = passenger.querySelector('input[name="passenger-name[]"]').value.trim();
        const age = passenger.querySelector('input[name="passenger-age[]"]').value.trim();
        const seat = passenger.querySelector('input[name="seat[]"]').value.trim();
        if (!name || !age || !seat) {
            allDetailsFilled = false;
        }
    });

    if (!allDetailsFilled) {
        alert("Please fill in all passenger details, including seat selection.");
        return false;
    }

    // Check payment details based on selected payment method
    if (!validatePaymentDetails(paymentSelect)) {
        alert("Please fill in all payment details.");
        return false;
    }

    return true;
}

// Validate payment details based on selected payment method
function validatePaymentDetails(paymentMethod) {
    let isValid = true;
    if (paymentMethod === "credit-card" || paymentMethod === "debit-card") {
        const cardNumber = document.querySelector(`#${paymentMethod}-box input[placeholder="Enter card number"]`).value.trim();
        const expiryDate = document.querySelector(`#${paymentMethod}-box input[placeholder="MM/YY"]`).value.trim();
        const cvv = document.querySelector(`#${paymentMethod}-box input[placeholder="Enter CVV"]`).value.trim();
        isValid = cardNumber && expiryDate && cvv;
    } else if (paymentMethod === "net-banking") {
        const bankName = document.querySelector("#net-banking-box input[placeholder='Enter bank name']").value.trim();
        const accountNumber = document.querySelector("#net-banking-box input[placeholder='Enter account number']").value.trim();
        isValid = bankName && accountNumber;
    } else if (paymentMethod === "upi") {
        const upiId = document.querySelector("#upi-box input[placeholder='Enter UPI ID']").value.trim();
        isValid = !!upiId;
    }
    return isValid;
}

// Submit payment and complete booking
function submitPayment(paymentBoxId) {
    if (validateBooking()) {
        document.getElementById(paymentBoxId).style.display = "none";
    } else {
        alert("Please fill in all fields before proceeding.");
    }
}

// Add event listener for "Pay and Book" button
document.getElementById("bookbtn").addEventListener("click", function() {
    if (validateBooking()) {
       
        // After successful validation, show the "Download Ticket" button
        document.getElementById("downloadBox").style.display = "block"; // Show the download button
    } else {
        alert("Please fill in all fields before proceeding.");
    }
});

// Generate and download the ticket PDF
document.getElementById("downloadBtn").addEventListener("click", function() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const passengerNames = Array.from(document.querySelectorAll("[name='passenger-name[]']"))
                                .map(input => input.value.trim());
    const passengerAges = Array.from(document.querySelectorAll("[name='passenger-age[]']"))
                               .map(input => input.value.trim());
    const passengerSeats = Array.from(document.querySelectorAll("[name='seat[]']"))
                               .map(input => input.value.trim());

    doc.text("Ticket Details", 10, 10);
    doc.text(`From: ${document.getElementById("from-input").value}`, 10, 20);
    doc.text(`To: ${document.getElementById("to-input").value}`, 10, 30);
    doc.text(`Train Number: ${document.getElementById("Train-input").value}`, 10, 40);
    doc.text(`Date: ${document.getElementById("date-input").value}`, 10, 50);
    doc.text(`Email: ${document.getElementById("email-input").value}`, 10, 60);
    doc.text(`Phone: ${document.getElementById("phone-input").value}`, 10, 70);

    doc.text("Passenger Details:", 10, 80);
    passengerNames.forEach((name, index) => {
        doc.text(`Name: ${name}, Age: ${passengerAges[index]}, Seat: ${passengerSeats[index]}`, 10, 90 + (index * 10));
    });

    const totalPayment = passengerNames.length * 500;  // Sample price calculation
    doc.text(`Total Payment: $${totalPayment}`, 10, 100 + (passengerNames.length * 10));

    doc.save("Ticket.pdf");
});
