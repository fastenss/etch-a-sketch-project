const buttonsDiv = document.createElement("div");
buttonsDiv.classList.add("buttons");

const inputBtn = document.createElement("button");
inputBtn.textContent = "Number of squares per side?";

const clearBtn = document.createElement("button");
clearBtn.textContent = "Clear";

let containerDiv = document.querySelector(".container");
document.body.insertBefore(buttonsDiv, containerDiv)
buttonsDiv.append(inputBtn);
buttonsDiv.append(clearBtn);

function grid(n) {
   containerDiv.innerHTML = ""; //reset grid
   containerDiv.style.setProperty("--squareSize", n);

   for (let i = 0; i < n * n; i++) {
      const squareDiv = document.createElement("div");
      squareDiv.classList.add("square");
      // random colors
      squareDiv.addEventListener("mouseover", function() {
         const r = Math.floor(Math.random() * 256);
         const g = Math.floor(Math.random() * 256);
         const b = Math.floor(Math.random() * 256);
         squareDiv.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      });
      containerDiv.append(squareDiv);
   }
}
// default grid
grid(16);

let input = 0;
inputBtn.onclick = function() {
   input = Number(prompt("Number of squares per side?"));

   if (input > 100) {
      input = 100;
   } else if (input == 0) { // user enters empty str or cancel
      input = 16;
      grid(16);
   }
   grid(input);
}

clearBtn.onclick = function() {
   containerDiv.innerHTML = "";
   grid(input || 16);
}