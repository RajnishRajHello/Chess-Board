//

const boxes = document.querySelectorAll(".board div");

// numbering the boxes
// ----------
// let boxNo = 0;
// boxes.forEach((e) => {
//   e.innerText = boxNo;
//   boxNo++;
// });

// console.log( boxes.length -1);
console.log(boxes);

let previousBox = 0;
console.log(previousBox);

let character = "";
console.log(character);


boxes.forEach((div, index) => {
  div.addEventListener("click", () => {
      if (!boxes[index].innerText) {
        boxes[index].innerText = character;
        boxes[previousBox].innerText = "";
      }
    previousBox = index;
    console.log(previousBox);
    
    character = boxes[index].innerText;
    console.log(character);
    
  });
});
