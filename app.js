// Import Data

import info, {
  announcement,
  openingHour,
  contact,
  socialMedia,
} from "./src/js/import";

// Phone Call
const callButtons = [
  "callButton1",
  "callButton2",
  "callButton3",
  "callButton4",
];
function callNumber() {
  window.location.href = `tel:${contact.phone}`;
}
callButtons.forEach((id) => {
  document.getElementById(id)?.addEventListener("click", function () {
    callNumber();
  });
});

// Open maps
const map = ["map1", "map2"];

function openMap() {
  window.open(contact.map, "_blank");
}
map.forEach((id) => {
  document.getElementById(id)?.addEventListener("click", function () {
    openMap();
  });
});

// Menu navigation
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
// If CliCK is outside both navigation and hamburger icon
document.addEventListener("click", function (event) {
  if (!navigation.contains(event.target) && !menu.contains(event.target)) {
    navigation.classList.add("hidden");
    navigation.classList.remove("flex", "flex-col");
  }
});

// Question dropdown
const questionBtn = document.getElementById("questionBtn");
const questionList = document.getElementById("questionList");
const questionArrow = document.getElementById("questionArrow");

if (questionBtn && questionList && questionArrow) {
  questionBtn.addEventListener("click", function () {
    if (questionList.classList.contains("hidden")) {
      questionList.classList.add("flex");
      questionList.classList.remove("hidden");
      questionArrow.classList.add("rotate-180");
    } else {
      questionList.classList.add("hidden");
      questionList.classList.remove("flex");
      questionArrow.classList.remove("rotate-180");
    }
  });
}

// Sticky call banner
const sticky = document.getElementById("mobile-sticky");
const footer = document.getElementById("footer");

if (sticky && footer) {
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
    { threshold: 0 },
  );

  observer.observe(footer);
}
