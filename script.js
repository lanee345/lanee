function mostrarCuriosidade() {

    let curiosidades = [
        "A série se passa na Carolina do Norte.",
        "John B é o protagonista da história.",
        "JJ é um dos melhores amigos de John B.",
        "Os Pogues são conhecidos como um grupo de amigos."
    ];

    let numero = Math.floor(Math.random() * curiosidades.length);

    document.getElementById("curiosidade").innerHTML =
        curiosidades[numero];
}
