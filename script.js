const menus = document.querySelectorAll('.personagens');

menus.forEach(menu => {
    menu.addEventListener('mouseenter', () => {
        menu.style.transition = '0.3s';
        menu.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.18)';
        menu.style.borderRadius = '8px';
    });

    menu.addEventListener('mouseleave', () => {
        menu.style.boxShadow = 'none';
    });
});

const personagens = document.querySelectorAll('.personagem');

personagens.forEach(personagem => {
    personagem.style.transition = 'transform 0.3s ease';

    personagem.addEventListener('mouseenter', () => {
        personagem.style.transform = 'translateY(-6px)';
    });

    personagem.addEventListener('mouseleave', () => {
        personagem.style.transform = 'translateY(0)';
    });
});
