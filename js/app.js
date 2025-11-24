/**
 * Azure Virtual Desktop Information Agent - Main Application
 * Handles home page interactions and navigation
 */

class AVDApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addAnimations();
    }

    setupEventListeners() {
        // Handle example question clicks
        const exampleItems = document.querySelectorAll('.example-item');
        exampleItems.forEach(item => {
            item.addEventListener('click', (e) => {
                this.handleExampleClick(e.target.textContent);
            });
        });

        // Handle CTA button
        const ctaButton = document.querySelector('.cta-button');
        if (ctaButton) {
            ctaButton.addEventListener('click', (e) => {
                this.handleCTAClick(e);
            });
        }
    }

    handleExampleClick(questionText) {
        // Store the question text in localStorage to pass to agent page
        localStorage.setItem('avd-question', questionText.replace(/[""]/g, ''));
        
        // Show feedback that question was selected
        this.showQuestionSelected();
        
        // Navigate to agent page after short delay
        setTimeout(() => {
            window.location.href = 'agent.html';
        }, 500);
    }

    showQuestionSelected() {
        // Create a temporary notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 24px;
            background-color: var(--azure-green);
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-weight: 600;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = 'Question selected! Redirecting...';
        
        // Add slide-in animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // Remove after animation
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 600);
    }

    handleCTAClick(e) {
        e.preventDefault();
        
        // Add loading state
        const button = e.currentTarget;
        const originalText = button.innerHTML;
        button.innerHTML = '<span class="cta-icon">⏳</span> Loading...';
        button.style.pointerEvents = 'none';
        
        // Simulate brief loading then navigate
        setTimeout(() => {
            window.location.href = 'agent.html';
        }, 300);
    }

    addAnimations() {
        // Add scroll-triggered animations
        this.observeElements();
        
        // Add hover effects to feature cards
        this.enhanceFeatureCards();
    }

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe elements that should animate in
        const elementsToObserve = document.querySelectorAll(
            '.feature-card, .examples-category, .info-card'
        );
        
        elementsToObserve.forEach(el => {
            observer.observe(el);
        });
    }

    enhanceFeatureCards() {
        const featureCards = document.querySelectorAll('.feature-card');
        
        featureCards.forEach(card => {
            // Add subtle animation on hover
            card.addEventListener('mouseenter', () => {
                const icon = card.querySelector('.feature-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                    icon.style.transition = 'transform 0.3s ease';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                const icon = card.querySelector('.feature-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new AVDApp();
    console.log('AVD Information Agent initialized');
});