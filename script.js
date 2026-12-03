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
