// Import Data
import info from "./src/js/import";

// Phone Call
const callButtons = [
  "callButton1",
  "callButton2",
  "callButton3",
  "callButton4",
];
function callNumber() {
  window.location.href = `tel:${info.phone}`;
}
callButtons.forEach((id) => {
  document.getElementById(id)?.addEventListener("click", function () {
    callNumber();
  });
});

// Open maps
const map = ["map1", "map2"];

function openMap() {
  window.open(info.map, "_blank");
}
map.forEach((id) => {
  document.getElementById(id)?.addEventListener("click", function () {
    openMap();
  });
});

// Menu navigation
function navigationResponsive() {
  const navigation = document.getElementById("navigation");
  const menu = document.getElementById("menu");

  menu.addEventListener("click", function (event) {
    event.stopPropagation();

    if (navigation.classList.contains("hidden")) {
      navigation.classList.add("flex", "flex-col");
      navigation.classList.remove("hidden");
    } else {
      navigation.classList.add("hidden");
      navigation.classList.remove("flex", "flex-col");
    }
  });

  document.addEventListener("click", function (event) {
    // If click is outside both navigation and hamburger icon
    if (!navigation.contains(event.target) && !menu.contains(event.target)) {
      navigation.classList.add("hidden");
      navigation.classList.remove("flex", "flex-col");
    }
  });
}

navigationResponsive();

// Sticky call button
const sticky = document.getElementById("mobile-sticky");
const footer = document.getElementById("footer");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        sticky.classList.remove("opacity-100", "visible");
        sticky.classList.add("opacity-0", "invisible");
      } else {
        sticky.classList.remove("opacity-0", "invisible");
        sticky.classList.add("opacity-100", "visible");
      }
    });
  },
  {
    threshold: 0,
  },
);
observer.observe(footer);
