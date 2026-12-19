document.addEventListener("DOMContentLoaded", function () {

  const dataForm = document.getElementById("data-form");
  const networkSelect = document.getElementById("network");
  const phoneInput = document.getElementById("phone");
  const plansBox = document.querySelector(".plans");
  const selectedDisplay = document.getElementById("selected-plan");

  let selectedPlan = null;
  let currentCategory = "Special Plan 🔥";

  const planLists = {
    "MTN": {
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
    },

    "Airtel": {
      "Special Plan 🔥": [],
      "Daily": [
        ["75MB", "1 day", 75],
        ["110MB", "1 day", 100],
        ["500MB", "1 day", 350]
      ],
      "Weekly": [
        ["500MB", "7 days", 500],
        ["1GB", "7 days", 800],
        ["4GB", "7 days", 1500],
        ["10GB", "7 days", 3000]
      ],
      "Monthly": [
        ["2GB", "30 days", 1500],
        ["3GB", "30 days", 2000],
        ["8GB", "30 days", 3000],
        ["10GB", "30 days", 4000],
        ["13GB", "30 days", 5000]
      ]
    },

    "Glo": {
      "Special Plan 🔥": [],
      "Daily": [
        ["45MB", "1 day", 50],
        ["125MB", "1 day", 100],
        ["275MB", "2 days", 200]
      ],
      "Weekly": [
        ["1.55GB", "7 days", 500],
        ["1.1GB", "14 days", 750],
        ["3.7GB", "7 days", 1000],
        ["6GB", "7 days", 1500],
        ["9GB", "7 days", 2000],
        ["24.5GB", "7 days", 5000]
      ],
      "Monthly": [
        ["2.6GB", "30 days", 1000],
        ["5.2GB", "30 days", 1500],
        ["6.25GB", "30 days", 2000],
        ["7.25GB", "30 days", 2500],
        ["15GB", "30 days", 3500],
        ["30GB", "30 days", 5000],
        ["45GB", "30 days", 7000]
      ]
    },

    "9mobile": {
      "Special Plan 🔥": [],
      "Daily": [
        ["250MB", "1 day", 200]
      ],
      "Weekly": [
        ["200MB", "7 days", 200],
        ["750MB", "14 days", 500],
        ["3.4GB", "7 days", 1500]
      ],
      "Monthly": [
        ["2GB", "30 days", 1000],
        ["2.3GB", "30 days", 1200],
        ["3.2GB", "30 days", 1500],
        ["4.5GB", "30 days", 2000],
        ["5.2GB", "30 days", 2500],
        ["6.2GB", "30 days", 3000],
        ["8.4GB", "30 days", 4000],
        ["11.4GB", "30 days", 5000]
      ]
    }
  };

  function showPlans(category) {
    currentCategory = category;
    selectedPlan = null;
    selectedDisplay.textContent = "No plan selected";

    const network = networkSelect.value;
    const plans = planLists[network][category];

    if (!plans || plans.length === 0) {
      plansBox.innerHTML =
        '<p style="padding:15px;color:#777;">No plans available in this category yet.</p>';
      return;
    }

    plansBox.innerHTML = plans.map((plan, index) => `
      <button type="button" class="plan"
        data-price="${plan[2]}"
        data-index="${index}">
        ${plan[0]}<br>
        ${plan[1]}<br>
        ₦${plan[2].toLocaleString()}
      </button>
    `).join("");
  }

  document.getElementById("buy-data-btn").onclick = function () {
    dataForm.hidden = false;
    dataForm.scrollIntoView({ behavior: "smooth" });
  };

  document.getElementById("buy-airtime-btn").onclick = function () {
    alert("Airtime screen coming soon!");
  };

  // CATEGORY BUTTONS
  document.querySelectorAll(".categories button").forEach(tab => {
    tab.onclick = function (event) {
      event.preventDefault();

      document.querySelectorAll(".categories button").forEach(item => {
        item.style.background = "#f3f3f3";
        item.style.color = "#555";
      });

      this.style.background = "#e92329";
      this.style.color = "white";

      showPlans(this.textContent.trim());
    };
  });

  // SELECT PLAN
  plansBox.addEventListener("click", function (event) {
    const plan = event.target.closest(".plan");
    if (!plan) return;

    document.querySelectorAll(".plan").forEach(item => {
      item.classList.remove("selected");
    });

    plan.classList.add("selected");

    selectedPlan = plan.dataset.price;

    selectedDisplay.textContent =
      "Selected plan: ₦" +
      Number(selectedPlan).toLocaleString();
  });

  // NETWORK PREFIX SUGGESTIONS
  const networkPrefixes = {
    "MTN": [
      "0803", "0806", "0703", "0706",
      "0813", "0816", "0810", "0814",
      "0903", "0906", "0913", "0916"
    ],
    "Airtel": [
      "0802", "0808", "0708", "0812",
      "0701", "0902", "0907", "0901", "0912"
    ],
    "Glo": [
      "0805", "0807", "0705", "0815",
      "0811", "0905", "0915"
    ],
    "9mobile": [
      "0809", "0817", "0818", "0908", "0909"
    ]
  };phoneInput.addEventListener("input", function () {
  const phone = this.value.replace(/\D/g, "").substring(0, 11);

  if (this.value !== phone) {
    this.value = phone;
  }

  const prefix = phone.substring(0, 4);
  const message = document.getElementById("network-message");

  if (phone.length < 4) {
    message.textContent = "";
    return;
  }

  let detectedNetwork = null;

  for (const network in networkPrefixes) {
    if (networkPrefixes[network].includes(prefix)) {
      detectedNetwork = network;
      break;
    }
  }

  if (detectedNetwork) {
    networkSelect.value = detectedNetwork;
    message.textContent =
      detectedNetwork + " suggested from number prefix. Please confirm.";
    showPlans(currentCategory);
  } else {
    message.textContent = "Network not recognised. Please select manually.";
  }
});

  // NETWORK CHANGE
  networkSelect.addEventListener("change", function () {
    showPlans(currentCategory);
  });

  // PURCHASE REVIEW
  document.getElementById("continue-data").onclick = function () {
    const phone = phoneInput.value.trim();
    const network = networkSelect.value;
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

  // DEFAULT CATEGORY
  showPlans(currentCategory);

});
