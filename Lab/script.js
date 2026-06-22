document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    // Mobile Hamburger Toggle Open/Close Handler
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        icon.className = navLinks.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
    });

    // Auto Collapse Mobile Navigation view overlay menu upon selection
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuToggle.querySelector('i').className = 'fas fa-bars';
            }
        });
    });

    // Accordion Control Engine for Medical Test Panels
    const panels = document.querySelectorAll('.category-panel');
    
    panels.forEach(panel => {
        const header = panel.querySelector('.panel-header');
        header.addEventListener('click', () => {
            const isOpen = panel.classList.contains('active');
            
            // Collapse other panels dynamically to avoid cluttered screen space
            panels.forEach(p => p.classList.remove('active'));
            
            // Assign active target state if closed prior to event
            if (!isOpen) {
                panel.classList.add('active');
            }
        });
    });
});