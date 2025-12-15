const containerTabellone = document.getElementById("tabellone");

for (let i = 1; i <= 90; i++) {
  const newDiv = document.createElement("div");
  newDiv.textContent = i;
  containerTabellone.appendChild(newDiv);
}

const celle = containerTabellone.querySelectorAll("div");

const generateRandomNumber = function () {
  const buttonOfNumbers = document.getElementById("randomizerButton");
  buttonOfNumbers.addEventListener("click", function () {
    const randomNumb = Math.ceil(Math.random() * 90);
    for (let i = 0; i < celle.length; i++) {
      const cella = celle[i];
      if (parseInt(cella.textContent) === randomNumb) {
        cella.style.backgroundColor = "red";
        cella.classList.add("estratto");
      }
    }
  });
};
generateRandomNumber();
