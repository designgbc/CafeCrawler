// Reviews page: sorting, load more, and the "Write a Review" form.

const reviews = [
  { name: "Maya L.", rating: 5, daysAgo: 2,
    text: "Great spot to work in the morning. The big windows bring in lots of light, and I found an outlet by the wall.",
    photos: ["images/review-1.jpg", "images/review-2.jpg"] },
  { name: "Daniel C.", rating: 4, daysAgo: 5,
    text: "Good coffee and plenty of seating. It gets loud after lunch, but the Wi-Fi held up for a couple of calls.", photos: [] },
  { name: "Priya S.", rating: 3, daysAgo: 7,
    text: "Loved the pastries. I'd come back for coffee, but it was hard to find a table with an outlet on Saturday.", photos: [] },
  { name: "Jordan T.", rating: 5, daysAgo: 12,
    text: "The accessible entrance and wide aisles made it easy to get around with my stroller.", photos: [] },
  { name: "Sam W.", rating: 4, daysAgo: 20,
    text: "A calm place to read on a weekday afternoon. The espresso was smooth and the staff were friendly.", photos: [] },
  { name: "Lena K.", rating: 2, daysAgo: 30,
    text: "Nice space, but the line was long and every seat by the window was taken.", photos: [] }
];

const PAGE_SIZE = 3;
let visibleCount = PAGE_SIZE;

const listElement = document.getElementById("review-list");
const sortSelect = document.getElementById("sort-select");
const loadMoreButton = document.getElementById("load-more");
const statusElement = document.getElementById("review-status");
const dialog = document.getElementById("write-dialog");
const form = document.getElementById("review-form");

function timeAgo(days) {
  if (days === 0) return "Just now";
  if (days < 7) return `${days} ${days === 1 ? "day" : "days"} ago`;
  const weeks = Math.floor(days / 7);
  return `${weeks} ${weeks === 1 ? "week" : "weeks"} ago`;
}

function getSortedReviews() {
  const list = [...reviews];
  const mode = sortSelect.value;
  if (mode === "highest") list.sort((a, b) => b.rating - a.rating || a.daysAgo - b.daysAgo);
  else if (mode === "lowest") list.sort((a, b) => a.rating - b.rating || a.daysAgo - b.daysAgo);
  else list.sort((a, b) => a.daysAgo - b.daysAgo);
  return list;
}

function createStars(rating) {
  const stars = document.createElement("span");
  stars.className = "stars";
  stars.setAttribute("aria-label", `${rating} out of 5 stars`);
  stars.innerHTML = `<span class="star-on">${"★".repeat(rating)}</span><span class="star-off">${"★".repeat(5 - rating)}</span>`;
  return stars;
}

function createReviewCard(review) {
  const card = document.createElement("article");
  card.className = "review-card";

  const top = document.createElement("div");
  top.className = "review-card__top";
  const name = document.createElement("h3");
  name.textContent = review.name;
  const time = document.createElement("span");
  time.textContent = timeAgo(review.daysAgo);
  top.append(name, time);

  const text = document.createElement("p");
  text.textContent = review.text;

  card.append(top, createStars(review.rating), text);

  if (review.photos.length > 0) {
    const photos = document.createElement("div");
    photos.className = "review-card__photos";
    review.photos.forEach((src) => {
      const photo = document.createElement("div");
      photo.setAttribute("role", "img");
      photo.setAttribute("aria-label", `Photo from ${review.name}'s visit`);
      photo.style.backgroundImage = `url('${src}')`;
      photos.append(photo);
    });
    card.append(photos);
  }
  return card;
}

function render() {
  listElement.replaceChildren(...getSortedReviews().slice(0, visibleCount).map(createReviewCard));
  loadMoreButton.hidden = visibleCount >= reviews.length;
}

sortSelect.addEventListener("change", render);

loadMoreButton.addEventListener("click", () => {
  visibleCount += PAGE_SIZE;
  render();
});

document.getElementById("write-btn").addEventListener("click", () => dialog.showModal());
document.getElementById("cancel-btn").addEventListener("click", () => dialog.close());

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  reviews.push({
    name: data.get("name").trim(),
    rating: Number(data.get("rating")),
    daysAgo: 0,
    text: data.get("text").trim(),
    photos: []
  });
  sortSelect.value = "recent";
  render();
  form.reset();
  dialog.close();
  statusElement.textContent = "Thanks! Your review was added.";
});

render();
