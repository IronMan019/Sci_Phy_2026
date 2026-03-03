// Set the date we're counting down to (April 1, 2026 10:00:00)
const countDownDate = new Date("Apr 1, 2026 10:00:00").getTime();

// Update the countdown every 1 second
const x = setInterval(function() {
  const now = new Date().getTime();
  const distance = countDownDate - now;

  // Time calculations for days, hours, minutes and seconds
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Display the result
  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours;
  document.getElementById("minutes").innerHTML = minutes;
  document.getElementById("seconds").innerHTML = seconds;

  // If the countdown is over
  if (distance < 0) {
    clearInterval(x);
    document.getElementById("countdown").innerHTML = "THE FEST HAS BEGUN!";
  }
}, 1000);

// --- EVENT MODAL LOGIC ---
const modal = document.getElementById("event-modal");
const closeBtn = document.querySelector(".close-btn");
const cards = document.querySelectorAll(".event-card");
const checkbox = document.getElementById("agree-checkbox");
const registerBtn = document.getElementById("register-btn");
const modalTitle = document.getElementById("modal-title");
const modalType = document.getElementById("modal-type");

// 1. Open modal when any event card is clicked
cards.forEach(card => {
    card.addEventListener("click", () => {
        const title = card.getAttribute("data-title");
        const type = card.getAttribute("data-type");
        const formLink = card.getAttribute("data-form");

        modalTitle.innerText = title;
        modalType.innerText = type;
        registerBtn.href = formLink;

        checkbox.checked = false;
        registerBtn.classList.remove("active");

        modal.style.display = "block";
    });
});

// 2. Close modal when the 'X' is clicked
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// 3. Close modal if user clicks anywhere in the dark background outside the box
window.addEventListener("click", (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
});

// 4. Toggle the Register Button Glow when checkbox is clicked
checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
        registerBtn.classList.add("active");
    } else {
        registerBtn.classList.remove("active");
    }
});

// --- DEADLINE LOGIC ---
function checkDeadlines() {
  const now = new Date();

  const offlineDeadline = new Date(2026, 2, 20, 23, 59); // March 20
  const foodDeadline    = new Date(2026, 2, 25, 23, 59); // March 25
  const onlineDeadline  = new Date(2026, 2, 27, 23, 59); // March 27

  if (now > offlineDeadline) {
      document.querySelectorAll('.event-card[data-type="Offline"]').forEach(card => {
          card.classList.add('btn-disabled');
      });
      document.getElementById('offline-msg').classList.add('msg-expired');
      document.getElementById('offline-msg').innerText = "Offline Registration: CLOSED";
  }

  if (now > foodDeadline) {
      const foodBtn = document.querySelector('.order-btn');
      if(foodBtn) foodBtn.classList.add('btn-disabled');
      document.getElementById('food-msg').classList.add('msg-expired');
      document.getElementById('food-msg').innerText = "Food Orders: CLOSED";
  }

  if (now > onlineDeadline) {
      document.querySelectorAll('.event-card[data-type="Online"]').forEach(card => {
          card.classList.add('btn-disabled');
      });
      document.getElementById('online-msg').classList.add('msg-expired');
      document.getElementById('online-msg').innerText = "Online Registration: CLOSED";
  }
}

// Run the check immediately
checkDeadlines();