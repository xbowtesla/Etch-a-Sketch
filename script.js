let div = document.querySelector("div");

for (i = 0; i < 16 * 16; i++) {
    const square = document.createElement("div");
    square.classList.add("square"); // or square.className = "square"
    div.appendChild(square);
    
    square.addEventListener("mouseenter", () => {
        square.classList.add("hover");
    })

    square.addEventListener("mouseleave", () => {
        square.classList.remove("hover");
    })

}

function newGrid() {
    let squaresPerSide = +prompt("How many squares per side?");

    if (squaresPerSide < 0) {
        return "There can't be negative amount of squares";
    } else if (squaresPerSide > 100) {
        return "The limit is 100";
    }

    

    document.documentElement.style.setProperty("--squares-per-side", squaresPerSide);
}

let button = document.querySelector("button");
button.addEventListener("click", newGrid);

