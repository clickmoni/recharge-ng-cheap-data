document.getElementById("buy-data-btn").onclick = function () {
  document.getElementById("data-form").hidden = false;
};

document.querySelectorAll("button")[1].onclick = function () {
  alert("Airtime purchase section is coming soon!");
};
document.getElementById("continue-data").onclick = function () {
  const phone = document.getElementById("phone").value;

  if (phone.length !== 11) {
    alert("Enter a valid 11-digit phone number.");
    return;
  }

  alert("Details received! This is a demo only.");
};
