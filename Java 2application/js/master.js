

// Toggle Menu
let toggleBtn = document.querySelector(".toggle-menu");
let tLinks = document.querySelector(".erty");

toggleBtn.onclick = function(e){

    // Stop Prpagation
    e.stopPropagation();

    // Toggle Class "menu-active" On Button
    this.classList.toggle("menu-active");

    // Toggle Class "open" On Link
    tLinks.classList.toggle("open");
}

// Click Anywhere Outside Menu And Toggle Button
document.addEventListener("click", (e) =>{
    if(e.target !== toggleBtn && e.target !== tLinks){

        // Chek If Menu Is Open
        if(tLinks.classList.contains("open")){

    // Toggle Class "menu-active" On Button
    toggleBtn.classList.toggle("menu-active");

    // Toggle Class "open" On Link
    tLinks.classList.toggle("open");
        }

    }
})
// Stop Prpagation On Menu
tLinks.onclick = function(e){
  e.stopPropagation();
}

var iek = document.getElementById('main')
var display = 0;

function hideShow(){
    if(display == 1){
        iek.style.display = 'block';
        display = 0;
    }else{
    iek.style.display = 'none';
    display = 1;
    }
}



// setting default attribute to disabled of minus button
document.querySelector(".minus-btn").setAttribute("disabled", "disabled");

// taking value to increment decrement input value

var valueCount

// plus button
document.querySelector(".plus-btn").addEventListener("click", function(){
    // getting value of input

    valueCount = document.getElementById("quantity").value;

    // input value increment by 1
    valueCount++;

    document.getElementById("quantity").value = valueCount

      if(valueCount > 1)
    {
        document.querySelector(".minus-btn").removeAttribute("disabled");
        document.querySelector(".minus-btn").classList.remove("disabled");
    }
})

// plus button
document.querySelector(".minus-btn").addEventListener("click", function(){
    // getting value of input

    valueCount = document.getElementById("quantity").value;

    // input value increment by 1
    valueCount--;

    document.getElementById("quantity").value = valueCount

    if(valueCount == 1)
    {
        document.querySelector(".minus-btn").setAttribute("disabled", "disabled")
    }
})



function myFunction(imgs){
    var image = imgs.src;
    var imagealternate = imgs.alt;
    
    document.getElementById('expandedImg').parentElement.style.display = "block";

     document.getElementById('expandedImg').src = image ;
       document.getElementById('imgtext').innerHTML= imagealternate;
}





// let toggler = document.querySelector(".toggle");
// let skseswr = document.querySelector(".sksesw")
// let close = document.querySelector(".close")


//  toggler.onclick = function(){
//    skseswr.classList.add("open");
//  }
//   close.onclick = function(){
//     this.parentElement.classList.remove("open")
//  }


var iek = document.getElementById('sksesw')
var display = 0;

function hideShow(){
    if(display == 1){
        iek.style.display = 'block';
        display = 0;
    }else{
    iek.style.display = 'none';
    display = 1;
    }
}



// window.onload = function(){
//     slideOne();
//     slideTwo();
// }

// let slidfghhg = document.querySelector(".slider-track");
// let sliderMaxValue = document.getElementById("slider-1").max;

// function slideOne(){
// fillColor();
// }
// function slideTwo(){
//     fillColor();
// }
// function fillColor(){
//     percent1 = (slideOne.value / sliderMaxValue) * 100;

//        percent2 = (slideOne.value / sliderMaxValue) * 100;
//     sliderTrack.style.background = `linear-gradient(to right, #dadae5 ${percent1}%, #3264fe ${percent1}% ,  #3264fe ${percent2}%,  #dadae5 ${percent2}%)`
       
// }

window.onload = function () {
  slideMin();
  slideMax();
};

const minVal = document.querySelector(".min-val");
const maxVal =  document.querySelector(".max-val");
const priceInputMin = document.querySelector(".min-input");
const priceInputMax = document.querySelector(".max-input");
const minTooltip = document.querySelector(".min-tooltip");
const maxTooltip = document.querySelector(".max-tooltip");
const minGap = 0;
const range = document.querySelector(".slider-track");
const sliderMinValue = parseInt(minVal.min);
const sliderMaxValue = parseInt(maxVal.max);

function slideMin(){
    let gap = parseInt(maxVal.value) - parseInt(minVal.value);
  if(gap <= minGap) {
    minVal.value = parseInt(maxVal.value) - minGap;
  } 
  minTooltip.innerHTML = "$" + minVal.value;
  priceInputMin.value = minVal.value;
  setArea();
}

function slideMax(){
      let gap = parseInt(maxVal.value) - parseInt(minVal.value);
  if(gap <= minGap) {
    maxVal.value = parseInt(minVal.value) + minGap;
  }   
  maxTooltip.innerHTML = "$" +  maxVal.value;
  priceInputMax.value = maxVal.value;
  setArea();
}

function setArea(){
    range.style.left = (minVal.value / sliderMaxValue) * 100 + "%";
    minTooltip.style.left = (minVal.value / sliderMaxValue) * 100 + "%";
    range.style.right = 100 - (maxVal.value / sliderMaxValue) * 100 + "%";
    maxTooltip.style.right = 100 - (maxVal.value / sliderMaxValue) * 100 + "%";
}

function setMinInput(){
    let minPrice = parseInt(priceInputMin.value);
    if(minPrice < sliderMinValue){
        priceInputMin.value = sliderMinValue;
    }
    minVal.value = priceInputMin.value;
    slideMin();
}

function setMaxInput(){
    let maxPrice = parseInt(priceInputMax.value);
        if(maxPrice < sliderMaxValue){
        priceInputMax.value = sliderMaxValue;
    }
    maxVal.value = priceInputMax.value;
    slideMax();
}

let scrollContainer = document.querySelector(".qwer");
let backBtn = document.getElementById("backBtn");
let nextBtn = document.getElementById("nextBtn");

scrollContainer.addEventListener("wheel", (evt) =>{
    evt.preventDefault();
    scrollContainer.scrollLeft += evt.deltay;
});

nextBtn.addEventListener("click", ()=>{
    scrollContainer.style.scrollBehavior = "smooth";
   scrollContainer.scrollLeft += 360;
});

backBtn.addEventListener("click", ()=>{
     scrollContainer.style.scrollBehavior = "smooth";
   scrollContainer.scrollLeft -= 360;
});