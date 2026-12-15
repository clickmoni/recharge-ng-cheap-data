const dataButton = document.getElementById("buy-data-btn");
const dataForm = document.getElementById("data-form");

dataButton.onclick = function () {
  dataForm.hidden = false;
  dataForm.scrollIntoView({ behavior: "smooth" });
};

document.getElementById("buy-airtime-btn").onclick = function () {
  alert("Airtime purchase screen is coming soon!");
};

document.getElementById("continue-data").onclick = function () {
  const phone = document.getElementById("phone").value;

  if (!/^\d{11}$/.test(phone)) {
    alert("Enter a valid 11-digit phone number.");
    return;
  }

  alert("Details received! Demo only.");
};
