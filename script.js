const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const content = document.querySelector('.content');
const successMessage = document.getElementById('successMessage');

// Fonction pour générer une position aléatoire
function getRandomPosition() {
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calculer les limites pour que le bouton reste visible
    const maxX = containerRect.width - btnRect.width - 20;
    const maxY = containerRect.height - btnRect.height - 20;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    return {
        x: randomX,
        y: randomY
    };
}

// Fonction pour déplacer le bouton "Non"
function moveNoButton() {
    const position = getRandomPosition();
    noBtn.style.position = 'absolute';
    noBtn.style.left = position.x + 'px';
    noBtn.style.top = position.y + 'px';
    noBtn.style.transition = 'all 0.3s ease';
}

// Détecter quand la souris s'approche du bouton "Non"
noBtn.addEventListener('mouseenter', function() {
    moveNoButton();
});

// Détecter aussi quand la souris est proche (pour plus de difficulté)
noBtn.addEventListener('mousemove', function(e) {
    const rect = noBtn.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    // Si la souris est très proche du centre du bouton, le déplacer
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distance = Math.sqrt(
        Math.pow(mouseX - centerX, 2) + Math.pow(mouseY - centerY, 2)
    );
    
    if (distance < 100) {
        moveNoButton();
    }
});

// Gérer le clic sur "Oui"
yesBtn.addEventListener('click', function() {
    content.classList.add('hidden');
    successMessage.classList.remove('hidden');
    
    // Animation de confettis (optionnel)
    createConfetti();
});

// Fonction pour créer des confettis
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f5576c', '#f093fb'];
    const emojis = ['💖', '💕', '💗', '💝', '🎉', '🎊'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.fontSize = Math.random() * 20 + 15 + 'px';
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 50);
    }
}

// Ajouter l'animation CSS pour les confettis
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Empêcher le clic droit sur le bouton "Non" (optionnel)
noBtn.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    moveNoButton();
});

// Si elle essaie de cliquer avec le clavier (Tab + Enter), déplacer aussi
noBtn.addEventListener('focus', function() {
    moveNoButton();
});
