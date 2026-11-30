
const offers = [
    {
        title: "Offer 1: Family Chocolate Cake",
        description: "Get 20% off on our large double-layer Belgian chocolate cake.",
         
      
    },
    {
        title: "Offer 2: Buy 2 Tarts, Get 1 Free",
        description: "Order any two fruit tarts and enjoy a third mini tart for free!"
    },
    {
        title: "Offer 3: Morning Coffee & Croissant",
        description: "Start your day with a fresh butter croissant and coffee for just $6."
    },
    {
        title: "Offer 4: Birthday Party Box",
        description: "Special discount on 24 assorted cupcakes for your birthday celebrations."
    },
    {
        title: "Offer 5: Weekend Cheesecake Deal",
        description: "Buy any two slices of Caramel Cheesecake and get a free drink."
    },
    {
        title: "Offer 6: Golden Macarons Pack",
        description: "Save $5 when you buy our luxury 12-piece French macarons gift box."
    }
];

let currentOfferIndex = 0;

function showOffer() {
    const offerBox = document.getElementById("offer-box");
    const currentOffer = offers[currentOfferIndex];

    offerBox.innerHTML = `
        <div class="image-placeholder" style="height: 150px;">
            <img src="offer${currentOfferIndex + 1}.jpg" alt="Offer Image">
            <span>[ Offer ${currentOfferIndex + 1} Image Here ]</span>
        </div>
        <h3>${currentOffer.title}</h3>
        <p>${currentOffer.description}</p>
        <small>Offer ${currentOfferIndex + 1} of ${offers.length}</small>
    `;
}

function nextOffer() {
    currentOfferIndex++;
    if (currentOfferIndex >= offers.length) {
        currentOfferIndex = 0; // Go back to first offer
    }
    showOffer();
}

function prevOffer() {
    currentOfferIndex--;
    if (currentOfferIndex < 0) {
        currentOfferIndex = offers.length - 1; // Go to last offer
    }
    showOffer();
}

// Load the first offer when page opens
showOffer();



const restaurantImages = [
    "./images/img16.jpeg",
    "./images/img21.jpeg",
    "./images/img18.jpeg",
    "./images/img4.jpeg",
    "./images/img11.jpeg",
    "./images/img20.jpeg",
    "./images/img7.jpeg",
    "./images/img8.jpeg",
    "./images/img9.jpeg",
    "./images/img12.jpeg",
    "./images/img19.jpeg",
    "./images/img13.jpeg"
];

const galleryGrid = document.getElementById("gallery-grid");

// Loop through the 12 images and display them
for (let i = 0; i < restaurantImages.length; i++) {
    galleryGrid.innerHTML += `
        <div class="image-placeholder">
            <img src="${restaurantImages[i]}" alt="Restaurant Photo ${i + 1}">
            <span>[ Photo ${i + 1} Here ]</span>
        </div>
    `;
}



function submitForm(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email");
    const message = document.getElementById("message").value;

    const emailError = document.getElementById("emailError");

    if (name.trim() === "" || message.trim() === "") {
        alert("Please fill all fields!");
        return;
    }

    if (!email.checkValidity()) {
        emailError.innerText = "Please enter a valid email!";
        emailError.style.color = "red";
        return;
    }

    emailError.innerText = "";

    alert("Thank you " + name + "! Your message has been sent to Golden Taste.");
}
