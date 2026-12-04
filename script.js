const imagens = document.querySelectorAll(".card img");

imagens.forEach(function(imagem) {

    imagem.addEventListener("mouseenter", function() {
        imagem.style.transform = "translateY(-10px)";
    });

    imagem.addEventListener("mouseleave", function() {
        imagem.style.transform = "translateY(0)";
    });

});
