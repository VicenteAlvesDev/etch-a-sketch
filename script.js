
let grid = document.querySelector(".grid");
let input = document.querySelector("#input");
let button = document.querySelector("#btn");

let color = function() {
    let randomColor = Math.floor(Math.random() * 16777215).toString(16);
    return "#" + randomColor.padStart(6, '0');
}

function createGrid(side) {
    grid.innerHTML = "";

    for (let y = 0; y < side; y++) {
        const row = document.createElement("div");
        row.classList.add("row");

        for (let x = 0; x < side; x++) {
            const cell = document.createElement("div");
            cell.classList.add("part");
            cell.addEventListener("mouseenter", () => {
                cell.style.backgroundColor = color();
            });
            row.appendChild(cell);
        }

        grid.appendChild(row);
    }
}

createGrid(16);

button.addEventListener("click", () => {
    const answer = prompt("Quantos quadrados por lado? (1 a 100)");
    if (answer === null) return;

    const side = Number(answer);
    if (!Number.isInteger(side) || side < 1 || side > 100) {
        alert("Digite um número inteiro de 1 a 100.");
        return;
    }

    createGrid(side);
});
