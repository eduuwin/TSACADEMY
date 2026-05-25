const generateBtn = document.getElementById("generateBtn");
const timer = document.getElementById("timer");
const progressCircle = document.getElementById("progressCircle");

const signalBox = document.getElementById("signalBox");
const signalText = document.getElementById("signalText");
const signalIcon = document.getElementById("signalIcon");
const signalPair = document.getElementById("signalPair");
const signalTime = document.getElementById("signalTime");

const pairName = document.getElementById("pairName");
const accuracy = document.getElementById("accuracy");
const brasilTime = document.getElementById("brasilTime");

const marketBtns = document.querySelectorAll(".market-btn");
const pairSelect = document.getElementById("pairSelect");

let market = "OTC";
let generating = false;

const otcPairs = [
  "EUR/USD OTC",
  "GBP/USD OTC",
  "USD/JPY OTC",
  "AUD/CAD OTC",
  "EUR/JPY OTC",
  "EUR/AUD OTC",
  "AUD/JPY OTC",
  "BTC/USD OTC",
  "BNB/USD OTC",
  "NETFLIX OTC",
  "EUR/GBP OTC",
  "USD/CAD OTC",
  "NZD/USD OTC",
  "USD/CHF OTC",
  "EUR/CAD OTC"
];

const openPairs = [
  "EUR/USD",
  "GBP/USD",
  "USD/JPY",
  "AUD/USD",
  "EUR/GBP",
  "EUR/AUD",
  "AUD/JPY",
  "BTC/USD",
  "BNB/USD",
  "NETFLIX",
  "EUR/CAD",
  "USD/CAD",
  "NZD/USD",
  "USD/CHF",
  "GBP/JPY"
];

function loadPairs(){

  pairSelect.innerHTML = "";

  const pairs =
  market === "OTC"
  ? otcPairs
  : openPairs;

  pairs.forEach(pair => {

    const option =
    document.createElement("option");

    option.value = pair;
    option.innerText = pair;

    pairSelect.appendChild(option);

  });

  pairName.innerText = pairSelect.value;

}

marketBtns.forEach(btn => {

  btn.addEventListener("click", () => {

    marketBtns.forEach(button => {
      button.classList.remove("active");
    });

    btn.classList.add("active");

    market = btn.dataset.market;

    loadPairs();

  });

});

pairSelect.addEventListener("change", () => {

  pairName.innerText = pairSelect.value;

});

function updateTime(){

  const now = new Date();

  const options = {
    timeZone:"America/Sao_Paulo",
    hour:"2-digit",
    minute:"2-digit",
    second:"2-digit"
  };

  brasilTime.innerText =
  new Intl.DateTimeFormat(
    "pt-BR",
    options
  ).format(now);

}

setInterval(updateTime,1000);
updateTime();

function generateSignal(){

  if(generating) return;

  generating = true;

  signalBox.classList.add("hidden");

  generateBtn.disabled = true;

  generateBtn.innerText =
  "IA ANALISANDO MERCADO...";

  let count = 20;

  timer.innerText = count;

  const circumference = 691;

  progressCircle.style.strokeDashoffset = 0;

  const interval = setInterval(() => {

    count--;

    timer.innerText = count;

    const offset =
    circumference -
    (count / 20) * circumference;

    progressCircle.style.strokeDashoffset =
    offset;

    accuracy.innerText =
    Math.floor(Math.random() * 5 + 90) + "%";

    if(count <= 0){

      clearInterval(interval);

      const signal =
      Math.random() > 0.5
      ? "COMPRA"
      : "VENDA";

      signalText.innerText = signal;

      signalPair.innerText =
      pairSelect.value;

      const now = new Date();

      now.setMinutes(
        now.getMinutes() + 1
      );

      const nextTime =
      now.toLocaleTimeString(
        "pt-BR",
        {
          hour:"2-digit",
          minute:"2-digit"
        }
      );

      signalTime.innerText =
      `Entrada para ${nextTime}`;

      if(signal === "COMPRA"){

        signalIcon.innerText = "↑";

        signalText.style.color =
        "#00ff88";

      } else {

        signalIcon.innerText = "↓";

        signalText.style.color =
        "#ff3b3b";

      }

      signalBox.classList.remove("hidden");

      let wait = 60;

      generateBtn.innerText =
      `PRÓXIMO SINAL EM ${wait}s`;

      const waitInterval =
      setInterval(() => {

        wait--;

        generateBtn.innerText =
        `PRÓXIMO SINAL EM ${wait}s`;

        if(wait <= 0){

          clearInterval(waitInterval);

          generateBtn.disabled = false;

          generateBtn.innerText =
          "GERAR SINAL";

          generating = false;

        }

      },1000);

    }

  },1000);

}

generateBtn.addEventListener(
  "click",
  generateSignal
);

loadPairs();