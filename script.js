let container = document.querySelector(".container");
let squaresPerSide = 16;
let para = document.querySelector("p");
let isRandom = false;

function createGrid() {
    for (let i = 0; i < squaresPerSide**2; i++) {
        const square = document.createElement("div");
        square.classList.add("square"); // or square.className = "square"
        container.appendChild(square);

        square.addEventListener("click", () => {
            square.classList.toggle("painted");
            
            if (isRandom) {
                square.style.backgroundColor = previewColor; // defined inside mouseenter's eventlistener
            } else {
                square.classList.add("hover");
            }
        })

        square.addEventListener("mouseenter", () => {
            // if painted, let it be
            // if unpainted, give color
            if (square.classList.contains("painted")) {
                return;
            } else {
                if (isRandom) { 
                    let previewColor = getRandomRgb();
                    square.style.backgroundColor = previewColor;
                } else {
                    square.classList.add("hover");
                }
            }
            
        })

        square.addEventListener("mouseleave", () => {
            // if painted, let it be
            // if unpainted, remove color
            if (square.classList.contains("painted")) {
                return;
            } else {
                if (isRandom) {
                    square.style.backgroundColor = "";
                } else {
                    square.classList.remove("hover");
                }
            }
            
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

let button = document.querySelector("#change-grid");
button.addEventListener("click", newGrid);

let buttonRan = document.querySelector("#random");
buttonRan.addEventListener("click", () => {
    isRandom = !isRandom;
    buttonRan.textContent = isRandom ? "Original Color" : "Random Colors"; 
    // when israndom=false ; rancolors->oricolors
    
})

function getRandomRgb() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}


