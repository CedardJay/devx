// Mobile menu toggle
        document.querySelector('.mobile-menu').addEventListener('click', function () {
            const navLinks = document.querySelector('.nav-links');
            const authButtons = document.querySelector('.auth-buttons');

            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            authButtons.style.display = authButtons.style.display === 'flex' ? 'none' : 'flex';

            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.gap = '10px';
                

                navLinks.style.overflowY = 'auto';
                navLinks.style.maxHeight = '60vh';
                navLinks.style.maxWidth = '60vh';

                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.right = '0';
                navLinks.style.background = 'white';
                navLinks.style.padding = '1rem';
                navLinks.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';

                authButtons.style.flexDirection = 'column';
                authButtons.style.position = 'absolute';
                authButtons.style.top = 'calc(130% + 200px)';
                authButtons.style.left = '0';
                authButtons.style.right = '0';
                authButtons.style.background = 'white';
                authButtons.style.padding = '1rem';
                authButtons.style.maxWidth = '60vh';
                
            }
        });

     
// Close menu when clicking outside
document.addEventListener('click', function (e) {
    const navLinks = document.querySelector('.nav-links');
    const authButtons = document.querySelector('.auth-buttons');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    // Check if click is outside menu, navLinks, and authButtons
    if (!mobileMenu.contains(e.target) && 
        !navLinks.contains(e.target) && 
        !authButtons.contains(e.target)) {
        
        // Close the menu
        navLinks.style.display = 'none';
        authButtons.style.display = 'none';
    }
});

// Prevent clicks inside the menu from closing it
document.querySelector('.nav-links').addEventListener('click', function (e) {
    e.stopPropagation();
});

document.querySelector('.auth-buttons').addEventListener('click', function (e) {
    e.stopPropagation();
});



      // Observe all stat items and cards
        document.querySelectorAll('.stat-item, .mentor-card, .feature-card').forEach(el => {
            observer.observe(el);
        });

        // Add hover effects to buttons
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('mouseenter', function () {
                this.style.transform = 'translateY(-2px)';
            });

            btn.addEventListener('mouseleave', function () {
                this.style.transform = 'translateY(0)';
            });
        });