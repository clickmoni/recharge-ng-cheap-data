document.addEventListener("DOMContentLoaded", function () {

  const networkSelect = document.getElementById("network");
  const phoneInput = document.getElementById("phone");

  const purchaseSection = document.getElementById("purchase-section");
  const dataPanel = document.getElementById("data-panel");
  const airtimePanel = document.getElementById("airtime-panel");

  const plansBox = document.querySelector(".plans");
  const selectedDisplay = document.getElementById("selected-plan");
  const selectedAirtime = document.getElementById("selected-airtime");

  const purchaseMessage = document.getElementById("purchase-message");
  const networkMessage = document.getElementById("network-message");

  let selectedPlan = null;
  let selectedAmount = null;
  let currentCategory = "Special Plan 🔥";
  let currentService = "data";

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

  };

  function showMessage(message) {
    purchaseMessage.textContent = message;
  }

  function showPlans(category) {

    currentCategory = category;
    selectedPlan = null;

    selectedDisplay.textContent = "No plan selected";

    const network = networkSelect.value;
    const plans = planLists[network][category];

    if (!plans || plans.length === 0) {

      plansBox.innerHTML =
        '<p>No plans available in this category yet.</p>';

      return;
    }

    plansBox.innerHTML = plans.map((plan, index) => `

      <button type="button"
        class="plan"
        data-price="${plan[2]}"
        data-index="${index}">

        <strong>${plan[0]}</strong><br>
        ${plan[1]}<br>
        ₦${plan[2].toLocaleString()}<br>
        <small>Estimated 3% cashback: ₦${(plan[2] * 0.03).toFixed(2)}</small>

      </button>

    `).join("");

  }

  function openPurchase(service) {

    currentService = service;

    purchaseSection.hidden = false;

    document.getElementById("data-tab").classList.toggle(
      "active", service === "data"
    );

    document.getElementById("airtime-tab").classList.toggle(
      "active", service === "airtime"
    );

    dataPanel.hidden = service !== "data";
    airtimePanel.hidden = service !== "airtime";

    showMessage("");

    purchaseSection.scrollIntoView({
      behavior: "smooth"
    });

  }

  document.getElementById("buy-data-btn").onclick = function () {
    openPurchase("data");
  };

  document.getElementById("buy-airtime-btn").onclick = function () {
    openPurchase("airtime");
  };

  document.getElementById("data-tab").onclick = function () {
    openPurchase("data");
  };

  document.getElementById("airtime-tab").onclick = function () {
    openPurchase("airtime");
  };

  // CATEGORY BUTTONS

  document.querySelectorAll(".categories button").forEach(tab => {

    tab.onclick = function () {

      document.querySelectorAll(".categories button").forEach(item => {
        item.classList.remove("active");
      });

      this.classList.add("active");

      showPlans(this.textContent.trim());

    };

  });

  // SELECT DATA PLAN

  plansBox.addEventListener("click", function (event) {

    const plan = event.target.closest(".plan");

    if (!plan) return;

    document.querySelectorAll(".plan").forEach(item => {
      item.classList.remove("selected");
    });

    plan.classList.add("selected");

    selectedPlan = Number(plan.dataset.price);

    selectedDisplay.textContent =
      "Selected plan: ₦" + selectedPlan.toLocaleString();

  });

  // PHONE NUMBER INPUT

  phoneInput.addEventListener("input", function () {

    const phone = this.value.replace(/\D/g, "").substring(0, 11);

    this.value = phone;

    const prefix = phone.substring(0, 4);

    if (phone.length < 4) {
      networkMessage.textContent = "";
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

      networkMessage.textContent =
        detectedNetwork +
        " suggested from number prefix. Please confirm.";

      showPlans(currentCategory);

    } else {

      networkMessage.textContent =
        "Network not recognised. Please select manually.";

    }

  });

  // MANUAL NETWORK CHANGE

  networkSelect.addEventListener("change", function () {

    showPlans(currentCategory);

    networkMessage.textContent =
      "Selected network: " + this.value;

  });

  // AIRTIME AMOUNT SELECTION

  document.querySelectorAll(".airtime-option").forEach(button => {

    button.onclick = function () {

      document.querySelectorAll(".airtime-option").forEach(item => {
        item.classList.remove("selected");
      });

      this.classList.add("selected");

      selectedAmount = Number(this.dataset.amount);

      document.getElementById("custom-airtime").value = "";

      selectedAirtime.textContent =
        "Selected airtime: ₦" + selectedAmount.toLocaleString();

    };

  });

  // CUSTOM AIRTIME AMOUNT

  document.getElementById("custom-airtime").addEventListener(
    "input", function () {

      document.querySelectorAll(".airtime-option").forEach(item => {
        item.classList.remove("selected");
      });

      selectedAmount = Number(this.value);

      if (this.value === "") {
        selectedAmount = null;
        selectedAirtime.textContent =
          "No airtime amount selected";
        return;
      }

      selectedAirtime.textContent =
        "Entered amount: ₦" + selectedAmount.toLocaleString();

    }
  );

  // PHONE VALIDATION

  function validPhone() {

    const phone = phoneInput.value.trim();

    if (!/^\d{11}$/.test(phone)) {

      showMessage("Please enter a valid 11-digit phone number.");

      return false;

    }

    return true;

  }

  // DATA PURCHASE REVIEW

  document.getElementById("continue-data").onclick = function () {

    if (!validPhone()) return;

    if (!selectedPlan) {

      showMessage("Please select a data plan first.");

      return;

    }

    const phone = phoneInput.value;
    const network = networkSelect.value;

    const selected = document.querySelector(".plan.selected");

    const review =

      "DATA PURCHASE REVIEW\n\n" +
      "Network: " + network + "\n" +
      "Phone: " + phone + "\n" +
      "Plan: " + selected.innerText + "\n\n" +
      "Total: ₦" + selectedPlan.toLocaleString() +
      "\n\nDEMO ONLY: No purchase has occurred.";

    alert(review);

    showMessage(
      "Review completed. This is a demo; no data has been purchased."
    );

  };

  // AIRTIME PURCHASE REVIEW

  document.getElementById("continue-airtime").onclick = function () {

    if (!validPhone()) return;

    if (
      selectedAmount === null ||
      !Number.isFinite(selectedAmount) ||
      selectedAmount < 50 ||
      selectedAmount > 50000
    ) {

      showMessage(
        "Enter an airtime amount between ₦50 and ₦50,000."
      );

      return;

    }

    if (!Number.isInteger(selectedAmount)) {

      showMessage("Please enter a whole-number airtime amount.");

      return;

    }

    const phone = phoneInput.value;
    const network = networkSelect.value;

    alert(

      "AIRTIME PURCHASE REVIEW\n\n" +
      "Network: " + network + "\n" +
      "Phone: " + phone + "\n" +
      "Amount: ₦" + selectedAmount.toLocaleString() +
      "\n\nDEMO ONLY: No purchase has occurred."

    );

    showMessage(
      "Review completed. This is a demo; no airtime has been purchased."
    );

  };

  // FUND WALLET DEMO

  document.getElementById("fund-wallet").onclick = function () {

    alert(
      "Wallet funding is not available yet. " +
      "Payment integration has not been connected."
    );

  };

  // INITIAL DISPLAY

  showPlans(currentCategory);

});
