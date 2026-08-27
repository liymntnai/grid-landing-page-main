const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');
const body = document.querySelector('body');


const openMenu = function(){

    hamburger.classList.toggle('active')
    // console.log(hamburger.classList);
    menu.classList.toggle('active')
    body.classList.toggle('active')
}

hamburger.addEventListener('click', openMenu)