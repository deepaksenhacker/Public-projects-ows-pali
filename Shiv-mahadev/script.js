
const shivaling = document.querySelector('.img3');
const water = document.querySelector('.img2');
const flowers = document.querySelector('.img1');
const heading = document.querySelector('h1');


shivaling.addEventListener('click', () => {
    water.style.visibility = "visible";
    setInterval(() => {
        flowers.style.visibility = "visible";

    }, 2000);
    setInterval(() => {
        heading.style.visibility = "visible";

    }, 4000);


})


heading.addEventListener('click', () => {

    water.style.visibility = "hidden";
    flowers.style.visibility = "hidden";
   


})






