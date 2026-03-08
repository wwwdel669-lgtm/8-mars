// Création des cœurs flottants en arrière-plan
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.fontSize = (1 + Math.random() * 2) + 'rem';
        container.appendChild(heart);
    }
}

// Fonction d'explosion de cœurs
function explodeHearts() {
    const container = document.getElementById('heartsContainer');
    container.style.display = 'block';
    
    // Crée 30 cœurs qui explosent
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = ['❤️', '💖', '💗', '💓', '💕', '💞'][Math.floor(Math.random() * 6)];
            
            // Position aléatoire autour du bouton
            const button = document.getElementById('nextBtn');
            const rect = button.getBoundingClientRect();
            
            heart.style.left = (rect.left + rect.width / 2) + 'px';
            heart.style.top = (rect.top + rect.height / 2) + 'px';
            
            // Direction aléatoire
            const angle = Math.random() * Math.PI * 2;
            const distance = 200 + Math.random() * 200;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            heart.style.setProperty('--x', x + 'px');
            heart.style.setProperty('--y', y + 'px');
            
            container.appendChild(heart);
            
            // Supprime le cœur après l'animation
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }, i * 30); // Délai entre chaque cœur
    }
    
    // Cache le conteneur après l'animation
    setTimeout(() => {
        container.style.display = 'none';
    }, 2000);
}

// Gestion du clic sur le bouton
document.getElementById('nextBtn').addEventListener('click', function() {
    const hiddenSection = document.getElementById('hiddenSection');
    
    if (hiddenSection.style.display === 'none' || hiddenSection.style.display === '') {
        // Affiche la section avec animation
        hiddenSection.style.display = 'block';
        
        // Lance l'explosion de cœurs
        explodeHearts();
        
        // Change le texte du bouton
        this.innerHTML = 'ENCORE ❤️';
        this.style.background = 'linear-gradient(45deg, #6c5b7b, #355c7d)';
    } else {
        // Relance l'explosion de cœurs même si déjà affiché
        explodeHearts();
    }
});

// Initialisation
createFloatingHearts();

// Message dans la console
console.log('Bonne journée internationale des droits des femmes ! 💜');