// Phone call
document.getElementById("call-btn").addEventListener("click", () => {
  const phoneNumber = "(08) 9250 8618";
  window.location.href = `tel:${phoneNumber}`;
});

// Open maps
document.getElementById("map").addEventListener("click", function () {
  window.open("https://maps.app.goo.gl/S9C7xM9uKVa51Y2GA", "_blank");
});
