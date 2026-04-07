const baseURL = "https://latest.currency-api.pages.dev/v1/currencies";
const dropdowns = document.querySelectorAll(".select-box select");
let formBtn = document.querySelector("form button");
let amountField = document.querySelector("form input");
let fromCurr = document.querySelector(".from");
let toCurr = document.querySelector(".to");
const currRateMsg = document.querySelector(".curr-rate-msg");
const currConvertMsg = document.querySelector(".curr-convert-msg");
console.log(dropdowns);

window.addEventListener("load", () => {
  // currConvertMsg.innerText = "Click Above to get Rate";
  // currRateMsg.innerText = "USD to PKR";
  let rate = printValue(); //rate is the exchange rate between 2 currencies
});

for (let dropdown of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (dropdown.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    }
    if (dropdown.name === "to" && currCode === "PKR") {
      newOption.selected = "selected";
    }
    dropdown.append(newOption);
  }
  dropdown.addEventListener("change", (e) => {
    changeFlag(e.target);
    let rate = printValue(); //rate is the exchange rate between 2 currencies
    currConvertMsg.innerText = "Click Above to get Rate";
  });
}

const printValue = async () => {
  const URL = `${baseURL}/${fromCurr.value.toLowerCase()}.json`;
  let response = await fetch(URL);
  let data = await response.json();
  let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
  console.log(rate);
  currRateMsg.innerText = `${fromCurr.value.toUpperCase()} to ${toCurr.value.toUpperCase()} = ${rate.toFixed(4)}`;
  return rate;
};

const changeFlag = (target) => {
  let country = target.value;
  let countryCode = countryList[country];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/32.png`;
  let img = target.parentElement.querySelector("img");
  img.src = newSrc;
};

formBtn.addEventListener("click", async (evt) => {
  evt.preventDefault();
  let amount = amountField.value;
  if (amount === "1" || amount <= 0) {
    amount = "1";
    amountField.value = "1";
  }
  console.log(fromCurr.value, toCurr.value);
  let rate = await printValue(); //rate is the exchange rate between 2 currencies
  currConvertMsg.innerText = `${amount} ${fromCurr.value.toUpperCase()} = ${(amount * rate).toFixed(4)} ${toCurr.value.toUpperCase()}`;
});
