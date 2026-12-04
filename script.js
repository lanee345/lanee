alert("Script conectado!");

alert("Imagens: " + document.querySelectorAll(".cards .card img").length +
" | Menus: " + document.querySelectorAll("nav a").length);

const imagens = document.querySelectorAll(".cards .card img");
imagens.forEach(function(imagem) {

    imagem.addEventListener("mouseenter", function() {
        imagem.style.transform = "translateY(-10px)";
    });

    imagem.addEventListener("mouseleave", function() {
        imagem.style.transform = "translateY(0)";
    });
 });   
const menus = document.querySelectorAll("nav a");
menus.forEach(function(menu) {

    menu.addEventListener("mouseenter", function() {
        menu.style.boxShadow = "0 3px 10px rgba(0, 0, 0, 0.25)";
    });

    menu.addEventListener("mouseleave", function() {
        menu.style.boxShadow = "none";
    });
});
