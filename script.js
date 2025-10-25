const greyBtn = document.getElementById("grey");
const blackBox = document.querySelector(".square");

const whitebtn = document.getElementById("white");
const greenBox = document.querySelector(".rectangle");

const brownBtn = document.getElementById("brown");
const circleBox = document.querySelector(".circle");

const beigeBtn = document.getElementById("beige");
const lengthBox = document.querySelector(".length");


greyBtn.addEventListener("click", function () {
  if (blackBox.style.backgroundColor === "grey") {
    blackBox.style.backgroundColor = "black";
  } else {
    blackBox.style.backgroundColor = "grey";
  }
});

whitebtn.addEventListener("click", function () {
  if (greenBox.style.backgroundColor === "white") {
    greenBox.style.backgroundColor = "black";
  } else {
    greenBox.style.backgroundColor = "white";
  }});

brownBtn.addEventListener("click", function () {
    if (circleBox.style.backgroundColor === "brown") {
        circleBox.style.backgroundColor = "black";
    } else {
        circleBox.style.backgroundColor = "brown";
    }
 });
    beigeBtn.addEventListener("click", function () {
        if (lengthBox.style.backgroundColor === "beige") {      
            lengthBox.style.backgroundColor = "black";
        } else {
            lengthBox.style.backgroundColor = "beige";
        }
        });

