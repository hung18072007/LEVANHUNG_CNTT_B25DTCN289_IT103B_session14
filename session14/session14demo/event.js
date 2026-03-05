const handleClick = ()=>{
    console.log("click");
};
const btnElement  =document.querySelector("#btn");
const inputElement = document.querySelector("input");

// Cách 2
btnElement.onclick = () =>{
    console.log("click me");
    
};

// Cách 3 (recommned)
btnElement.addEventListener("click",()=>{
    console.log("clicked me");
    
});


// event là tham số ko bắt buộc của hàm trong sự kiện
// trả về thông tin của sự kiện
inputElement.addEventListener("input",(event)=>{
    console.log("Changing...",event.target.value);
    
})