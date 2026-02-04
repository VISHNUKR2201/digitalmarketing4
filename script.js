/* =========================================
   Nimo Digital Logic
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    /* 1. Mobile Menu Toggle */
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    if(menuBtn) {
        menuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
            
            // Icon toggle
            const icon = menuBtn.querySelector('ion-icon');
            if(nav.classList.contains('active')) {
                icon.setAttribute('name', 'close-outline');
            } else {
                icon.setAttribute('name', 'menu-outline');
            }
        });
    }

    /* 2. Pricing Toggle */
    const toggleSwitch = document.getElementById('pricingToggle');
    const amounts = document.querySelectorAll('.amount');

    if(toggleSwitch) {
        toggleSwitch.addEventListener('click', () => {
            toggleSwitch.classList.toggle('active');
            
            const isYearly = toggleSwitch.classList.contains('active');

            amounts.forEach(amount => {
                if(isYearly) {
                    amount.textContent = amount.getAttribute('data-yearly');
                } else {
                    amount.textContent = amount.getAttribute('data-monthly');
                }
            });
        });
    }

    /* 3. Simple reveal animation on scroll */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
        sec.style.opacity = '0';
        sec.style.transition = 'opacity 1s ease';
        observer.observe(sec);
    });

    // Add css class for visible
    const style = document.createElement('style');
    style.innerHTML = `
        section.visible { opacity: 1 !important; transform: translateY(0); }
        section { transform: translateY(20px); }
    `;
    document.head.appendChild(style);

});
