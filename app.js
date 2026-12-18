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
  const network = document.getElementById("network").value;
  const plan = document.querySelector(".plan.selected");

  if (!/^\d{11}$/.test(phone)) {
    alert("Enter a valid 11-digit phone number.");
    return;
  }

  if (!selectedPlan || !plan) {
    alert("Please select a data plan.");
    return;
  }

  alert(
    "PURCHASE REVIEW\n\n" +
    "Network: " + network + "\n" +
    "Phone: " + phone + "\n" +
    "Plan: " + plan.innerText +
    "\n\nDemo only. No purchase has occurred."
  );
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
const planLists = {
  "Special Plan 🔥": [
    ["500MB", "30 days", 350],
    ["1GB", "7 days", 499],
    ["2GB", "7 days", 999],
    ["3GB", "7 days", 1499],
    ["5GB", "7 days", 2500],
    ["7GB", "7 days", 3200],
    ["10GB", "7 days", 4200]
  ],
  "Daily": [
    ["110MB", "1 day", 100],
    ["500MB", "1 day", 350],
    ["1GB", "1 day", 500]
  ],
  "Weekly": [
    ["1GB", "7 days", 499],
    ["2.5GB", "2 days", 900],
    ["2GB", "7 days", 999],
    ["3.2GB", "2 days", 1000],
    ["4GB", "2 days", 1200],
    ["3GB", "7 days", 1499],
    ["5GB", "7 days", 2500],
    ["7GB", "7 days", 3200],
    ["11GB", "7 days", 3500],
    ["10GB", "7 days", 4200],
    ["20GB", "7 days", 5000]
  ],
  "Monthly": [
    ["500MB", "30 days", 350],
    ["7GB", "30 days", 3500],
    ["10GB", "30 days", 4500],
    ["14.5GB", "30 days", 5000],
    ["12.5GB", "30 days", 5500],
    ["18GB", "14 days", 6000],
    ["16.5GB", "30 days", 6500],
    ["20GB", "30 days", 7500],
    ["36GB", "30 days", 11000],
    ["65GB", "30 days", 16000],
    ["75GB", "30 days", 18000]
  ]
};

const plansBox = document.querySelector(".plans");
 function showPlans(category) {
  const network = document.getElementById("network").value;

  if (network !== "MTN") {
    plansBox.innerHTML = `
      <p style="padding:15px; color:#777;">
        ${network} demo catalogue is being prepared.
        Live plans and prices will be connected later.
      </p>
    `;

    selectedPlan = null;
    document.getElementById("selected-plan").textContent =
      "No plan selected";
    return;
  }

  plansBox.innerHTML = planLists[category].map(plan => `
    <button class="plan" data-price="${plan[2]}">
      ${plan[0]}<br>${plan[1]}<br>
      ₦${plan[2].toLocaleString()}<br>
      + ₦${(plan[2] * 0.03).toFixed(2)} Cashback
    </button>
  `).join("");

  selectedPlan = null;
  document.getElementById("selected-plan").textContent =
    "No plan selected";
 }

plansBox.innerHTML = planLists[category].map(plan => "<button class="plan" data-price="${plan[2]}"> ${plan[0]}<br>${plan[1]}<br> ₦${plan[2].toLocaleString()}<br> + ₦${(plan[2] * 0.03).toFixed(2)} Cashback </button>").join("");

selectedPlan = null;
document.getElementById("selected-plan").textContent =
"No plan selected";
  }

}

document.querySelectorAll(".categories button").forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll(".categories button").forEach(t =>
      t.style.borderBottom = "none"
    );

    tab.style.borderBottom = "3px solid #e92329";
    showPlans(tab.textContent.trim());
  };
});

plansBox.onclick = event => {
  const plan = event.target.closest(".plan");
  if (!plan) return;

  document.querySelectorAll(".plan").forEach(p =>
    p.classList.remove("selected")
  );

  plan.classList.add("selected");
  selectedPlan = plan.dataset.price;

  document.getElementById("selected-plan").textContent =
    "Selected plan: ₦" + selectedPlan;
};
const networkPrefixes = {
"MTN": ["0803", "0806", "0703", "0706", "0813", "0816", "0810", "0814", "0903", "0906", "0913", "0916"],
"Airtel": ["0802", "0808", "0708", "0812", "0701", "0902", "0907", "0901", "0912"],
"Glo": ["0805", "0807", "0705", "0815", "0811", "0905", "0915"],
"9mobile": ["0809", "0817", "0818", "0908", "0909"]
};

document.getElementById("phone").addEventListener("input", function () {
const prefix = this.value.substring(0, 4);
const networkSelect = document.getElementById("network");

for (const network in networkPrefixes) {
if (networkPrefixes[network].includes(prefix)) {
networkSelect.value = network;
return;
}
}
});
