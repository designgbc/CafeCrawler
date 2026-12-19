// Cafe detail page: About / Menu / Floor Plan tabs and the save button.

const tabs = document.querySelectorAll('[role="tab"]');

function showTab(selectedTab) {
  tabs.forEach((tab) => {
    const isSelected = tab === selectedTab;
    tab.setAttribute("aria-selected", isSelected);
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !isSelected;
  });
}

tabs.forEach((tab) => tab.addEventListener("click", () => showTab(tab)));

const cafeDetails = {
  "avenue-grid": {
    name: "Avenue Grid",
    image: "images/avenue-grid.jpg",
    secondaryImage: "images/avenue-grid-2.jpg",
    thirdImage: "images/avenue-grid-3.jpg",
    rating: "★★★★☆ 4.2 (120 reviews)",
    about: "A bright, high-ceilinged cafe with long shared tables and plenty of seats by the windows. A good stop for a laptop session or a catch-up with a friend."
  },
  "cafe-foret": {
    name: "Cafe Foret",
    image: "images/cafe-foret.jpg",
    secondaryImage: "images/cafe-foret-2.jpg",
    thirdImage: "images/cafe-foret-3.jpg",
    rating: "★★★★★ 4.8 (75 reviews)",
    about: "A cozy neighbourhood cafe with a relaxed atmosphere, laptop-friendly seating and a strong selection of coffee."
  },
  "project-seoul": {
    name: "Project Seoul",
    image: "images/project-seoul.jpg",
    secondaryImage: "images/project-seoul-2.jpg",
    thirdImage: "images/project-seoul-3.jpg",
    rating: "★★★★☆ 4.6 (60 reviews)",
    about: "A modern cafe inspired by Seoul, known for thoughtful drinks, comfortable seating and a welcoming late-opening atmosphere."
  },
  "black-wolf-coffee": {
    name: "Black Wolf Coffee",
    image: "images/black-wolf-coffee.jpg",
    secondaryImage: "images/black-wolf-coffee.jpg",
    thirdImage: "images/black-wolf-coffee.jpg",
    rating: "★★★★☆ 4.0",
    about: "A local coffee stop with a laid-back setting for a quick drink or a relaxed catch-up."
  },
  "dollop-coffee": {
    name: "Dollop Coffee",
    image: "images/dollop-coffee.png",
    secondaryImage: "images/dollop-coffee.png",
    thirdImage: "images/dollop-coffee.png",
    rating: "★★★★☆ 4.0",
    about: "A welcoming cafe with comfortable seating and a convenient spot for coffee with friends or study time."
  },
  "fern-and-finch-cafe": {
    name: "Fern and Finch Cafe",
    image: "images/fern-and-finch-coffee.jpg",
    secondaryImage: "images/fern-and-finch-coffee.jpg",
    thirdImage: "images/fern-and-finch-coffee.jpg",
    rating: "★★★★☆ 4.0",
    about: "A cozy neighbourhood cafe with inviting seating and a relaxed atmosphere for coffee and conversation."
  }
};

const selectedCafe = cafeDetails[new URLSearchParams(window.location.search).get("cafe")] || cafeDetails["avenue-grid"];
const detailName = document.getElementById("detail-name");
const detailRating = document.getElementById("detail-rating");
const detailAbout = document.getElementById("detail-about");
const directions = document.getElementById("detail-directions");

detailName.textContent = selectedCafe.name;
document.title = `${selectedCafe.name} | Cafe Crawler`;
detailRating.innerHTML = `${selectedCafe.rating} · <a href="reviews.html">Read Reviews</a>`;
detailAbout.textContent = selectedCafe.about;
directions.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${selectedCafe.name} Toronto`)}`;

const photoElements = [
  ["detail-photo-main", selectedCafe.image, `Inside ${selectedCafe.name}`],
  ["detail-photo-secondary", selectedCafe.secondaryImage, `${selectedCafe.name} seating`],
  ["detail-photo-third", selectedCafe.thirdImage, `${selectedCafe.name} entrance`]
];

photoElements.forEach(([id, image, label]) => {
  const photo = document.getElementById(id);
  photo.style.backgroundImage = `url('${image}')`;
  photo.setAttribute("aria-label", label);
});

// Save button toggles between saved and not saved
const saveButton = document.getElementById("save-btn");
saveButton.addEventListener("click", () => {
  const isSaved = saveButton.getAttribute("aria-pressed") === "true";
  saveButton.setAttribute("aria-pressed", !isSaved);
  saveButton.setAttribute("aria-label", isSaved ? "Save this cafe" : "Remove from saved cafes");
});
