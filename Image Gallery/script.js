const filterButtons=document.querySelectorAll(".buttons button");
const images=document.querySelectorAll(".gallery .image");

filterButtons.forEach(button=>{

button.onclick=()=>{

document.querySelector(".active").classList.remove("active");

button.classList.add("active");

let value=button.dataset.name;

images.forEach(image=>{

if(value=="all" || image.dataset.name==value){

image.classList.remove("hide");

}else{

image.classList.add("hide");

}

});

};

});

const preview=document.querySelector(".preview-box");

const previewImg=preview.querySelector("img");

const shadow=document.querySelector(".shadow");

const gallery=document.querySelectorAll(".gallery img");

let currentIndex=0;

gallery.forEach((img,index)=>{

img.onclick=()=>{

currentIndex=index;

showImage();

};

});

function showImage(){

preview.classList.add("show");

shadow.classList.add("show");

previewImg.src=gallery[currentIndex].src;

}

document.querySelector(".close").onclick=()=>{

preview.classList.remove("show");

shadow.classList.remove("show");

};

document.getElementById("next").onclick=()=>{

currentIndex++;

if(currentIndex>=gallery.length){

currentIndex=0;

}

showImage();

};

document.getElementById("prev").onclick=()=>{

currentIndex--;

if(currentIndex<0){

currentIndex=gallery.length-1;

}

showImage();

};

shadow.onclick=()=>{

preview.classList.remove("show");

shadow.classList.remove("show");

};