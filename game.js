let cookies = 0;
let clickPower = 1;
let cpsTotal = 0;
let goalCookies = 10000;
let playerWon = false;

let grandmaUpgrade = { id: 'grandma', cost: 50,  baseCost: 50,  bought: 0 };
let factoryUpgrade = { id: 'factory', cost: 200, baseCost: 200, bought: 0 };
let click2Upgrade  = { id: 'click2',  cost: 100, baseCost: 100, bought: 0 };

const upgrades = {
  grandma: grandmaUpgrade,
  factory: factoryUpgrade,
  click2:  click2Upgrade,
};

const cookieCountEl = document.getElementById('cookie-count');
const clickPowerEl  = document.getElementById('click-power');
const cookieBtn     = document.getElementById('cookie-btn');
const winMessageEl  = document.getElementById('win-message');
const progressBarEl = document.getElementById('progress-bar');
const progressTextEl = document.getElementById('progress-text');

function updateUI() {
  let cookiesRounded = Math.floor(cookies);
  cookieCountEl.textContent = cookiesRounded;
  clickPowerEl.textContent = clickPower;

  let percent = (cookiesRounded / goalCookies) * 100;
  if (percent > 100) {
    percent = 100;
  }
  progressBarEl.style.width = percent + '%';
  progressTextEl.textContent = cookiesRounded + ' / ' + goalCookies + ' 🍪';

  let grandmaBtn = document.querySelector('.buy-btn[data-upgrade="grandma"]');
  let grandmaCostSpan = document.getElementById('cost-grandma');
  grandmaCostSpan.textContent = upgrades['grandma'].cost;
  if (cookies < upgrades['grandma'].cost) {
    grandmaBtn.disabled = true;
  } else {
    grandmaBtn.disabled = false;
  }

  let factoryBtn = document.querySelector('.buy-btn[data-upgrade="factory"]');
  let factoryCostSpan = document.getElementById('cost-factory');
  factoryCostSpan.textContent = upgrades['factory'].cost;
  if (cookies < upgrades['factory'].cost) {
    factoryBtn.disabled = true;
  } else {
    factoryBtn.disabled = false;
  }

  let click2Btn = document.querySelector('.buy-btn[data-upgrade="click2"]');
  let click2CostSpan = document.getElementById('cost-click2');
  click2CostSpan.textContent = upgrades['click2'].cost;
  if (cookies < upgrades['click2'].cost) {
    click2Btn.disabled = true;
  } else {
    click2Btn.disabled = false;
  }

  if (cookies >= goalCookies && playerWon == false) {
    playerWon = true;
    showWinMessage();
  }
}

function showWinMessage() {
  winMessageEl.style.display = 'block';
  setTimeout(function() {
    winMessageEl.style.opacity = '1';
    winMessageEl.style.transform = 'scale(1)';
  }, 50);
}

cookieBtn.addEventListener('click', function() {
  cookies = cookies + clickPower;
  updateUI();
});

let allBuyButtons = document.querySelectorAll('.buy-btn');

allBuyButtons.forEach(function(btn) {
  btn.addEventListener('click', function() {
    let upgradeKey = btn.dataset.upgrade;
    let upgradeData = upgrades[upgradeKey];

    if (cookies < upgradeData.cost) {
      return;
    }

    cookies = cookies - upgradeData.cost;
    upgradeData.bought = upgradeData.bought + 1;

    let newCost = upgradeData.baseCost * Math.pow(1.4, upgradeData.bought);
    upgradeData.cost = Math.ceil(newCost);

    applyUpgrade(upgradeKey);
    updateUI();
  });
});

function applyUpgrade(key) {
  if (key === 'grandma') {
    cpsTotal = cpsTotal + 1;
  }
  if (key === 'factory') {
    cpsTotal = cpsTotal + 5;
  }
  if (key === 'click2') {
    clickPower = clickPower * 2;
  }
}

setInterval(function() {
  if (cpsTotal > 0) {
    cookies = cookies + cpsTotal;
    updateUI();
  }
}, 1000);

updateUI();
