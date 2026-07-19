/* Cogniq AI Interactive Logic script */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Header and Scroll Shadow
    const navbar = document.getElementById('main-navbar');
    
    const handleNavbarScroll = () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleNavbarScroll);
    // Trigger once on load in case the page is already scrolled
    handleNavbarScroll();
    
    
    // 2. Mobile Menu Toggle Drawer
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const mobileDrawer = document.getElementById('mobile-drawer-menu');
    const mobileToggleIcon = document.querySelector('.navbar-mobile-toggle');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    const toggleMobileMenu = () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        mobileToggleIcon.classList.toggle('open');
        
        // Prevent scroll on body when menu is open
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };
    
    menuToggleBtn.addEventListener('click', toggleMobileMenu);
    
    // Close mobile drawer when any link inside it is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileDrawer.classList.remove('open');
            mobileToggleIcon.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
    
    
    // 3. Scroll Reveal Animations using simple Scroll Listener (100% robust fallback)
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const triggerReveal = () => {
        const triggerBottom = window.innerHeight * 0.98; // Trigger when top of element is 98% down the viewport
        revealElements.forEach(el => {
            if (el.classList.contains('active')) return;
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
                if (delay > 0) {
                    setTimeout(() => {
                        el.classList.add('active');
                    }, delay);
                } else {
                    el.classList.add('active');
                }
            }
        });
    };
    
    window.addEventListener('scroll', triggerReveal);
    // Trigger on load
    triggerReveal();
    // Fallback trigger to ensure everything displays correctly
    setTimeout(triggerReveal, 1000);
    
    
    // 4. Smooth Anchor Link Navigation
    const allLinks = document.querySelectorAll('a[href^="#"]');
    allLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const hrefAttr = this.getAttribute('href');
            
            // Allow default behavior for lone hash link
            if (hrefAttr === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(hrefAttr);
            
            if (targetElement) {
                const navbarHeight = navbar.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - navbarHeight;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
