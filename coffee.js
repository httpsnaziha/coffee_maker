const order = {
    drink: "espresso",
    size: "medium",
};

const price = {
    espresso: 2.5,
    latte: 3.8,
    cappuccino: 3.6,
    matcha: 4.0,
    chai: 3.2,
    small: 0.0,
    medium: 0.5,
    large: 1.5,
};

const drinkColors = {
    espresso: "rgb(57, 20, 14)",
    latte: "#7b4f2e",
    capuccino:"#b97a46",
    matcha: "#4a7c3f",
    chai: "#b5812a",
};

const cupSize = {
    small: "40%",
    medium: "65%",
    large: "90%",
};

const cup = document.getElementById("cup");
const cupFill = document.getElementById("cup_fill");
const priceReceipt = document.getElementById("price_receipt");
const bobas = document.querySelectorAll("boba");
const ice = document.querySelectorAll("ice");
const strawberry = document.querySelectorAll("strawberry");

function updateCup() {
    cupFill.style.height = cupSize[order.size];
    cupFill.style.backgroundColor = drinkColors[order.drink];
}

document.querySelectorAll('input[name="coffee_type"]').forEach((input) => {
    input.addEventListener("change", function () {
        order.drink = this.value;
        updateCup();
    });
});

document.querySelectorAll('input[name="coffee_size"]').forEach((input) => {
    input.addEventListener("change", function () {
        order.size = this.value;
        updateCup();
    });
});

function toggleBoba(active) {
    document.querySelectorAll(".boba").forEach((b, i) => {
        setTimeout(() => {
            b.style.opacity = active ? "1" : "0";
            b.style.bottom = active ? (8 + (i % 2) * 14) + "px" : "-30px";
        },i * 120);
    });
};

function toggleIce(active) {
    document.querySelectorAll(".ice").forEach((ic,j)=>{
        setTimeout(()=>{  
            ic.style.opacity = active ? "1" : "0";
            ic.style.bottom = active ? (8 + (j % 2) * 14) + "px" : "-30px";
        },j * 120);
    });
}

function toggleStrawberry(active) {
  document.querySelectorAll(".strawberry").forEach((s,k)=>{
        setTimeout(()=>{  
            s.style.opacity = active ? "1" : "0";
            s.style.bottom = active ? (8 + (k % 2) * 14) + "px" : "-30px";
        },k * 120);
    });
}
document.querySelectorAll('input[name="coffee_extra"]').forEach((input) => {
    input.addEventListener("change", function () {
        if (this.value === "boba") toggleBoba(this.checked);
        if (this.value === "ice") toggleIce(this.checked);
        if (this.value === "strawberry") toggleStrawberry(this.checked);
    });
});
updateCup();