document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');

    // Check system preference on load
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Check local storage
    const storedTheme = localStorage.getItem('theme');
    
    if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
        document.body.setAttribute('data-theme', 'dark');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        let newTheme = 'light';
        
        if (currentTheme !== 'dark') {
            newTheme = 'dark';
            document.body.setAttribute('data-theme', 'dark');
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        } else {
            document.body.removeAttribute('data-theme');
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        }
        
        localStorage.setItem('theme', newTheme);
    });

    // Add mouse move parallax effect for graphic on desktop
    const mainCard = document.querySelector('.main-card');
    const f1 = document.querySelector('.floating-1');
    const f2 = document.querySelector('.floating-2');
    
    // Check if on desktop
    if (window.innerWidth > 1024 && mainCard) {
        let isAnimating = true;

        document.addEventListener('mousemove', (e) => {
            if (!isAnimating) return;
            
            const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 40;
            
            // Apply slight transforms for parallax effect
            mainCard.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
            f1.style.transform = `translate(${xAxis * 1.5}px, ${yAxis * 1.5}px)`;
            f2.style.transform = `translate(${xAxis * -1.2}px, ${yAxis * -1.2}px)`;
        });

        const heroGraphic = document.querySelector('.hero-graphic');
        
        // Pause animation class when hovering over
        heroGraphic.addEventListener('mouseenter', () => {
            mainCard.style.transition = 'none';
            f1.style.transition = 'none';
            f2.style.transition = 'none';
        });

        heroGraphic.addEventListener('mouseleave', () => {
            mainCard.style.transition = 'transform 0.5s ease-out';
            f1.style.transition = 'transform 0.5s ease-out';
            f2.style.transition = 'transform 0.5s ease-out';
            
            mainCard.style.transform = `translate(0px, 0px)`;
            f1.style.transform = `translate(0px, 0px)`;
            f2.style.transform = `translate(0px, 0px)`;
        });
    }
});
