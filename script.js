// Initialize variables at the top to avoid TDZ (Temporal Dead Zone) errors
let countersStarted = false;

// Stats Counter Animation Function
function animateCounters() {
    if (countersStarted) return;

    const counters = document.querySelectorAll('.stat-number');
    if (counters.length === 0) return;

    countersStarted = true;

    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps

        let current = 0;
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.innerText = Math.ceil(current).toLocaleString() + (target === 100 ? '%' : '+');
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target.toLocaleString() + (target === 100 ? '%' : '+');
            }
        };
        updateCounter();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Copy Download Link Functionality
    const copyBtn = document.getElementById('copy-link-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const downloadUrl = window.location.origin + '/download/saudi-job.apk';
            navigator.clipboard.writeText(downloadUrl).then(() => {
                const originalText = copyBtn.innerText;
                copyBtn.innerText = 'Link Copied!';
                copyBtn.style.backgroundColor = '#059669';
                
                setTimeout(() => {
                    copyBtn.innerText = originalText;
                    copyBtn.style.backgroundColor = '';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        });
    }

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        for (let i = 0; i < revealElements.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = revealElements[i].getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                revealElements[i].classList.add('active');
                
                // Trigger counter if stats section is revealed
                if (revealElements[i].classList.contains('stats-section')) {
                    animateCounters();
                }
            }
        }
    };

    // Events for Scroll
    window.addEventListener('scroll', revealOnScroll);

    // Initial checks
    revealOnScroll();
});
