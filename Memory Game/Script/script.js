const input = document.getElementById("testing");
const button = document.querySelector(".playButton");
const validateInput = (event) => {
    const target = event.target;

    if (target.value.length > 3) {
        console.log("large");
        button.disabled = false;

    } else {
        console.log("small");
        button.disabled = true;
    }
}

const handleSubmit = (event) => {
    event.preventDefault();
    localStorage.setItem("playerName", input.value); /* saves input name for later use on game.js */
    window.location = "./pages/game.html";
};

input.addEventListener(`input`, validateInput);
button.addEventListener(`click`, handleSubmit);
