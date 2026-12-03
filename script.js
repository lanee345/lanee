let cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.onmouseover = function() {
        this.style.transform = "translateY(-8px)";
        this.style.transition = "0.3s ease";
        this.style.boxShadow = "0 8px 18px rgba(0,0,0,0.20)";
    };

    card.onmouseout = function() {
        this.style.transform = "translateY(0)";
        this.style.boxShadow = "none";
    };

});
function aplicarEfeitos() {

    // Sombra nos menus
    let menus = document.querySelectorAll("nav a");

    menus.forEach(menu => {
        menu.onmouseover = function() {
            this.style.boxShadow = "0 4px 12px rgba(0,0,0,0.20)";
            this.style.transition = "0.3s";
        };

        menu.onmouseout = function() {
            this.style.boxShadow = "none";
        };
    });

    // Levantada nos personagens
    let personagens = document.querySelectorAll(
        ".personagem, .card-personagem, .card"
    );

    personagens.forEach(personagem => {
        personagem.onmouseover = function() {
            this.style.transform = "translateY(-6px)";
            this.style.transition = "0.3s ease";
        };

        personagem.onmouseout = function() {
            this.style.transform = "translateY(0)";
        };
    });
}

aplicarEfeitos();

