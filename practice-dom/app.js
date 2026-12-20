const appTitle = document.getElementById("app-title");
console.log(appTitle);

const tripCard = document.getElementsByClassName("trip-card");
console.log(tripCard);

const paragraph = document.getElementsByTagName("p");
console.log(paragraph);

const firstDestination = document.querySelector(".trip-dest");
console.log(firstDestination);

const allTripCards = document.querySelectorAll(".trip-card");

allTripCards.forEach((card) => {
    console.log(card.querySelector(".trip-dest").textContent);
});
