//1- Agregar a la tarjeta, el atributo "class" con el valor "card"
const tarjeta = document.querySelector('#tarjeta');
tarjeta.className = 'card';

//2- Agregar a la imagen, el atributo "src" con el valor "https://www.youtube.com/img/desktop/yt_1200.png"
const logo = document.querySelector('#logo');
logo.src = 'https://www.youtube.com/img/desktop/yt_1200.png';

//3- Quitarle al titulo la clase que le está dando un formato feo
const titulo = document.querySelector('.titulo-feo');
titulo.removeAttribute('class');

//4- Chequear si el link a youtube posee o no el atributo href
const linkYoutube = document.querySelector('#link_youtube');
let youtube = linkYoutube.hasAttribute('href');
console.log("¿YouTube tiene href?:", youtube);

//5- Obtener el href del link a wikipedia y mostrarlo por consola
const linkWiki = document.querySelector('#link_wikipedia');
let wikipedia = linkWiki.getAttribute('href');
console.log("Enlace Wikipedia:", wikipedia);
