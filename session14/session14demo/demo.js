// Các cách để lấy ra phần tử trong  DOM
console.log("document",document.getElementById("heading-1"));

// Lấy ra danh sách theo tên thẻ
const paragraphElement = document.getElementsByTagName("p");
console.log(paragraphElement);

// Lấy ra danh sách các thẻ theo class
const heading2Element = document.getElementsByClassName("heading-2");
console.log(heading2Element);

// lấy ra phần tử theo selector
const heading3Element = document.querySelector(".heading-3");
console.log(heading3Element);

// lấy ra phần tử theo selector
const allHeading3Element = document.querySelectorAll(".heading-3");
console.log(allHeading3Element);

//Lấy ra  các input type radio có name = gender
const allCheckBoxGender = document.querySelectorAll("input[name = 'gender']");
console.log(allCheckBoxGender);

allCheckBoxGender.forEach((gender)=>{
    console.log("gender:",gender);
});