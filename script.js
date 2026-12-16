let container = document.querySelector(".container");
let squaresPerSide = 16;
let para = document.querySelector("p");

function createGrid() {
    for (let i = 0; i < squaresPerSide**2; i++) {
        const square = document.createElement("div");
        square.classList.add("square"); // or square.className = "square"
        container.appendChild(square);
        
        square.addEventListener("mouseenter", () => {
            square.classList.add("hover");
        })

        square.addEventListener("mouseleave", () => {
            square.classList.remove("hover");
        })
    }
}

createGrid();

function newGrid() {
    squaresPerSideStr = prompt("How many squares per side? (1-100)");
    squaresPerSide = +squaresPerSideStr;

    if (squaresPerSideStr === "" ||
        squaresPerSideStr === null) {
        // clicking ok returns "" ; clicking cancel returns null
        return;
        }

    if (!Number.isInteger(squaresPerSide)) {
        alert("Keep it an integer!")
        return;
    }

    if (squaresPerSide < 0) {
        alert("There can't be negative amount of squares");
        return; // not break! break is for loops
    } else if (squaresPerSide > 100) {
        alert("The limit is 100");
        return;
    }

    container.replaceChildren(); // delete all children
    
    document.documentElement.style.setProperty("--squares-per-side", squaresPerSide);
    createGrid();
    para.textContent = `${squaresPerSide} x ${squaresPerSide} Grid`;
    
}

let button = document.querySelector("button");
button.addEventListener("click", newGrid);

