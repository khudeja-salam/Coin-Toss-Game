function tossCoin() {
    let para = document.getElementById("result");
    let coin = document.getElementById("coin");

    coin.classList.remove("flip-heads", "flip-tails");

    let tossResult = Math.random() < 0.5 ? "Heads" : "Tails";

    void coin.offsetWidth; // restart animation

    if (tossResult === "Heads") {
        coin.classList.add("flip-heads");
    } else {
        coin.classList.add("flip-tails");
    }

    para.textContent = "Flipping...";
    setTimeout(() => {
        para.textContent = "Result: " + tossResult;
    }, 1200);
}
