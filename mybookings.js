const bookingsList = document.getElementById("bookings-list");
const noBookings = document.getElementById("no-bookings");

function getBookings() {
  return JSON.parse(localStorage.getItem("myBookings")) || [];
}

function addLine(card, tag, text) {
  const line = document.createElement(tag);
  line.textContent = text;
  card.appendChild(line);
}

function cancelBooking(id) {
  if (!confirm("Cancel this booking?")) {
    return;
  }
  const remaining = getBookings().filter(booking => booking.id !== id);
  localStorage.setItem("myBookings", JSON.stringify(remaining));
  showBookings();
}

function showBookings() {
  const bookings = getBookings();
  bookingsList.innerHTML = "";
  noBookings.hidden = bookings.length > 0;

  bookings.forEach(booking => {
    const card = document.createElement("article");
    card.className = "booking-card";

    addLine(card, "h3", booking.room);
    addLine(card, "p", "Booking ID: KR-" + booking.id);
    addLine(card, "p", booking.guest);
    addLine(card, "p", booking.checkin + " to " + booking.checkout);
    addLine(card, "p", `Rooms: ${booking.rooms}, Adults: ${booking.adults}, Children: ${booking.children}`);
    addLine(card, "strong", booking.total);

    const receiptButton = document.createElement("button");
    receiptButton.textContent = "Download receipt";
    receiptButton.style.marginRight = "8px";
    receiptButton.addEventListener("click", () => downloadReceipt(booking));

    const button = document.createElement("button");
    button.textContent = "Cancel booking";
    button.addEventListener("click", () => cancelBooking(booking.id));
    card.appendChild(document.createElement("br"));
    card.appendChild(receiptButton);
    card.appendChild(button);

    bookingsList.appendChild(card);
  });
}

showBookings();