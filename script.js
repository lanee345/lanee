
let cards = document.querySelectorAll("div");

for (let i = 0; i < cards.length; i++) {

    cards[i].onmouseover = function() {
        this.style.transform = "scale(1.03)";
        this.style.transition = "0.3s";
    };

    cards[i].onmouseout = function() {
        this.style.transform = "scale(1)";
    };

}
