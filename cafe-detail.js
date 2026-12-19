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

// Save button toggles between saved and not saved
const saveButton = document.getElementById("save-btn");
saveButton.addEventListener("click", () => {
  const isSaved = saveButton.getAttribute("aria-pressed") === "true";
  saveButton.setAttribute("aria-pressed", !isSaved);
  saveButton.setAttribute("aria-label", isSaved ? "Save this cafe" : "Remove from saved cafes");
});
