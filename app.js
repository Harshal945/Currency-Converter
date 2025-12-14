const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");


window.addEventListener("load",()=>{
    updateExchangeRate();
})

for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) => {
        flag(evt.target);
    })
}

const flag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

const updateExchangeRate= async()=>{
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }
    console.log(amtVal);
    console.log(fromCurr.value, toCurr.value);
    let URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`

    let response = await fetch(URL);
    let result = await response.json();

    let from = fromCurr.value.toLowerCase();
    let to = toCurr.value.toLowerCase();

    let exRateCaluculated = amtVal * result[from][to];

    msg.innerText = `${amtVal} ${fromCurr.value} = ${toCurr.value} ${exRateCaluculated}`;
}