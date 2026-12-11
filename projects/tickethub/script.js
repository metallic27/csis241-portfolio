// Concert list shared between index.html and tickets.html
const concerts = [
  {
    id: 0,
    artist: "Burna Boy",
    tour: "No Sign of Weakness Tour",
    date: "Friday, January 15, 2027",
    time: "7:30 PM",
    image: "images/burna boy.jpg"
  },
  {
    id: 1,
    artist: "Giveon",
    tour: "Dear Beloved, The Tour",
    date: "Saturday, February 6, 2027",
    time: "8:00 PM",
    image: "images/giveon.jpg"
  },
  {
    id: 2,
    artist: "The Kid LAROI",
    tour: "The First Time Tour",
    date: "Friday, March 19, 2027",
    time: "7:30 PM",
    image: "images/kid-laroi.jpg"
  },
  {
    id: 3,
    artist: "Justin Bieber",
    tour: "Justice World Tour",
    date: "Saturday, April 10, 2027",
    time: "8:00 PM",
    image: "images/justin-bieber.jpg"
  },
  {
    id: 4,
    artist: "Smino",
    tour: "Luv 4 Rent Tour",
    date: "Friday, May 14, 2027",
    time: "8:00 PM",
    image: "images/smino.jpg"
  },
  {
    id: 5,
    artist: "Drake",
    tour: "It's All A Blur Tour",
    date: "Saturday, June 12, 2027",
    time: "8:30 PM",
    image: "images/drake.jpg"
  }
];
 
// Read "?concert=0" from the URL and update the top banner
function loadConcertBanner() {
  const bannerArtist = document.getElementById("banner-artist");
  if (!bannerArtist) return;

  const params = new URLSearchParams(window.location.search);
  const concertId = parseInt(params.get("concert"), 10);
  const selectedConcert = concerts[concertId] || concerts[0];

  document.getElementById("banner-image").src = selectedConcert.image;
  document.getElementById("banner-image").alt = `${selectedConcert.artist} concert banner`;
  document.getElementById("banner-tour").textContent = selectedConcert.tour;
  bannerArtist.textContent = selectedConcert.artist;
  document.getElementById("banner-datetime").textContent = `${selectedConcert.date} • ${selectedConcert.time}`;
}

loadConcertBanner();

// Track cart items and grab map/cart elements
let cart = [];
const sectionButtons = document.querySelectorAll(".sec");
const readout = document.getElementById("map-readout");
const messageEl = document.getElementById("cart-message");

// Add hover preview and click-to-add for each arena section
sectionButtons.forEach(button => {
  button.addEventListener("mouseenter", () => {
    if (!button.disabled) {
      readout.textContent = `${button.dataset.name} — $${button.dataset.price}`;
    }
  });

  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    addToCart(name, price);
    readout.textContent = `Added 1 ${name} ticket ($${price}) to cart.`;
  });
});

// Add new section to cart or increase quantity if already in cart
function addToCart(name, price) {
  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name: name, price: price, quantity: 1 });
  }

  messageEl.textContent = "";
  renderCart();
}

// Handle + and - quantity buttons in the sidebar
function updateQuantity(name, change) {
  const item = cart.find(i => i.name === name);
  if (!item) return;

  item.quantity += change;

  // Remove item if quantity hits 0
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.name !== name);
  }

  renderCart();
}

// Rebuild the ticket list HTML, update total, and highlight selected map sections
function renderCart() {
  const ticketList = document.getElementById("ticket-list");
  const ticketTotal = document.getElementById("ticket-total");

  ticketList.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name} - $${item.price} x ${item.quantity}</span>
      <div>
        <button type="button" onclick="updateQuantity('${item.name}', 1)">+</button>
        <button type="button" onclick="updateQuantity('${item.name}', -1)">-</button>
      </div>
    `;
    ticketList.appendChild(li);
  });

  ticketTotal.textContent = total.toFixed(2);

  // Turn map buttons green if they are in the cart
  sectionButtons.forEach(button => {
    const inCart = cart.some(item => item.name === button.dataset.name);
    button.classList.toggle("selected", inCart);
  });
}

// Confirm button checks if cart is empty or completes purchase
const confirmButton = document.getElementById("confirm-button");

confirmButton.addEventListener("click", () => {
  if (cart.length === 0) {
    messageEl.textContent = "Your cart is empty. Please select at least one ticket before confirming.";
    messageEl.style.color = "#f87171";
    return;
  }

  messageEl.textContent = "Tickets confirmed! Thank you for your purchase.";
  messageEl.style.color = "#4ade80";

  cart = [];
  renderCart();
  readout.textContent = "Hover or click a section on the map.";
});

//random test to help push
