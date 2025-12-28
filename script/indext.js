let heartCount = 0;
let coins = 100;
let copyCount = 0;

const heartTextCount = document.getElementById("heartTextCount");
const coinTextCount = document.getElementById("coinTextCount");
const callHistory = document.getElementById("histories");
const heartBtn = document.getElementById("heartBtn");
const copyBtn = document.getElementById("copyBtn");
const copyTextCount = document.getElementById("copyTextCount");
const clearBtn = document.getElementById("clearBtn");

//  Heart Button Logic
document.querySelectorAll("#heartBtn").forEach((btn) => {
  btn.addEventListener("click", () => {
    heartCount++;
    heartTextCount.innerText = heartCount;
  });
});

//  Call Button Logic
document.querySelectorAll("#callBtn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    let coins = Number(coinTextCount.innerText);

    if (coins < 20) {
      alert("You don't have enough coins!");
      return;
    }

    const card = e.currentTarget.closest(".card");
    console.log(card);
    const serviceName = card.querySelector(".service-name").innerText;
    const serviceNumber = card.querySelector("#service-number").innerText;
    // const serviceName = btn.dataset.name;
    // const serviceNumber = btn.dataset.number;

    coins -= 20;
    coinTextCount.innerText = coins;

    alert(`Calling ${serviceName} Number: ${serviceNumber}`);
    console.log(serviceName, serviceNumber);

    addToHistory(serviceName, serviceNumber);
  });
});

document.querySelectorAll("#copyBtn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const card = e.currentTarget.closest(".card");
    const number = card.querySelector("#service-number").innerText;

    navigator.clipboard.writeText(number);

    copyCount++;
    document.getElementById("copyTextCount").innerText = `${copyCount} Copy`;

    alert(`Copied: ${number}`);
  });
});

//  Add to Call History
function addToHistory(name, number) {
  const history = document.getElementById("histories");

  const li = document.createElement("li");
  li.className = "p-3 bg-base-100 rounded shadow";

  li.innerHTML = `
    <strong>${name}</strong><br>
    <span class="text-sm text-gray-500">${number}</span>
  `;

  history.appendChild(li);
}
clearBtn.addEventListener("click", () => {
  callHistory.innerHTML = "";
});
