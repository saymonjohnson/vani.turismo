document.addEventListener('DOMContentLoaded', function() {
    const changeImageBtn = document.getElementById('changeImageBtn');
    const heroImage = document.getElementById('heroImage');
    const heroTitle = document.querySelector('.hero-title');
    const heroBackground = document.querySelector('.hero-background');
    
    if (changeImageBtn && heroImage) {
        changeImageBtn.addEventListener('click', function() {
            // 🔥 SALVA A POSIÇÃO ATUAL ANTES DE MUDAR
            const currentScroll = window.pageYOffset;
            
            // Muda para a segunda imagem
            heroImage.src = 'assets/images/inicio_2.jpg';
            
            // 🔥 FORÇA MESMA ALTURA E POSIÇÃO
            heroImage.onload = function() {
                // Restaura a posição de scroll
                window.scrollTo(0, currentScroll);
                
                // Força o mesmo object-position
                heroImage.style.objectPosition = 'center 30%';
            };
            
            // Esconde o botão e título
            this.style.display = 'none';
            heroTitle.style.display = 'none';
        });
    }
});