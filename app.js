const dataForm = document.getElementById("data-form");

document.getElementById("buy-data-btn").onclick = () => {
  dataForm.hidden = false;
  dataForm.scrollIntoView({ behavior: "smooth" });
};

document.getElementById("buy-airtime-btn").onclick = () => {
  alert("Airtime screen coming soon!");
};

let selectedPlan = null;

document.querySelectorAll(".plan").forEach(plan => {
  plan.onclick = () => {
    document.querySelectorAll(".plan").forEach(p =>
      p.classList.remove("selected")
    );

    plan.classList.add("selected");
    selectedPlan = plan.dataset.price;

    document.getElementById("selected-plan").textContent =
      "Selected plan: ₦" + selectedPlan;
  };
});

document.getElementById("continue-data").onclick = () => {
  const phone = document.getElementById("phone").value;

  if (!/^\d{11}$/.test(phone)) {
    alert("Enter a valid 11-digit phone number.");
    return;
  }

  if (!selectedPlan) {
    alert("Please select a data plan.");
    return;
  }

  alert("Demo only. No payment or data purchase has occurred.");
};
document.querySelectorAll(".categories button").forEach(tab => {
  tab.onclick = function () {
    document.querySelectorAll(".categories button").forEach(item => {
      item.style.background = "#f3f3f3";
      item.style.color = "#555";
    });

    this.style.background = "#e92329";
    this.style.color = "white";

    alert(this.textContent + " category selected.");
  };
});
