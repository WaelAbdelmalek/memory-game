let flip = document.querySelectorAll(".inner");
let item = document.querySelectorAll(".inner .back img");
let back = document.querySelectorAll(".inner .back");
let front = document.querySelectorAll(".inner .front");
let card = document.querySelectorAll(".card");

let gameContainer = document.querySelector(".boxes");
let cards = Array.from(document.querySelectorAll(".card"));

cards.sort(() => Math.random() - 0.5);

cards.forEach((card) => {
  gameContainer.appendChild(card);
});

let isEqual = [];
let container = [];
let wrong = document.querySelector(".wrong");

setTimeout(() => {
  front.forEach((ele) => {
    ele.style.transform = " rotateY(0)";
  });

  back.forEach((ele) => {
    ele.style.transform = " rotateY(180deg)";
  });
}, 1000);

flip.forEach((ele) => {
  ele.onclick = function () {
    if (container.includes(this)) return;
    isEqual.push(this.querySelector(".back img").src);
    container.push(this);
    this.style.transform = "rotateY(180deg)";
    if (isEqual.length == 2) {
      if (isEqual[0] != isEqual[1]) {
        setTimeout(() => {
          container[0].style.transform = "rotateY(0)";
          container[1].style.transform = "rotateY(0)";
          isEqual.pop();
          isEqual.pop();
          container.pop();
          container.pop();
          wrong.innerHTML++;
        }, 500);
      } else {
        if (isEqual.length == 2) {
          isEqual.pop();
          isEqual.pop();
          container.pop();
          container.pop();
        }
      }
    }
  };
});
