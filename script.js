// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const tabs = document.querySelectorAll('.tab');
const nftItems = document.querySelectorAll('.nft-item');
const actionBtns = document.querySelectorAll('.action-btn');
const btnWallet = document.querySelector('.btn-wallet');
const btnSearch = document.querySelector('.btn-search');

// Navigation Active State
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Tab Filtering
tabs.forEach(tab => {
    tab.addEventListener('click', function() {
        tabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        // Filter NFTs based on selected category
        const category = this.textContent.toLowerCase();
        filterNFTs(category);
    });
});

function filterNFTs(category) {
    nftItems.forEach(item => {
        if (category === 'all') {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 100);
        } else {
            // In a real application, you would filter based on data attributes
            // For demo purposes, we'll randomly show/hide items
            const shouldShow = Math.random() > 0.5;
            if (shouldShow) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 100);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        }
    });
}

// Like/Share Actions
actionBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        
        // Toggle active state for like button
        if (this.querySelector('svg path[d*="M20.84 4.61"]')) {
            this.classList.toggle('liked');
            if (this.classList.contains('liked')) {
                this.style.color = '#ef4444';
                this.querySelector('svg').style.fill = '#ef4444';
            } else {
                this.style.color = '#333';
                this.querySelector('svg').style.fill = 'none';
            }
        }
        
        // Add animation
        this.style.transform = 'scale(1.2)';
        setTimeout(() => {
            this.style.transform = 'scale(1.1)';
        }, 200);
    });
});

// Wallet Connection
btnWallet.addEventListener('click', function() {
    if (this.textContent.includes('Connect')) {
        // Simulate wallet connection
        this.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                <path d="M2 17l10 5 10-5"></path>
                <path d="M2 12l10 5 10-5"></path>
            </svg>
            0x1234...5678
        `;
        this.style.background = 'linear-gradient(135deg, #4ade80, #22c55e)';
        
        // Show success message
        showNotification('Wallet connected successfully!', 'success');
    } else {
        // Disconnect wallet
        this.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="5" width="20" height="14" rx="2"></rect>
                <path d="M2 10h20"></path>
            </svg>
            Connect Wallet
        `;
        this.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        
        showNotification('Wallet disconnected', 'info');
    }
});

// Search Functionality
btnSearch.addEventListener('click', function() {
    const searchOverlay = createSearchOverlay();
    document.body.appendChild(searchOverlay);
    
    // Focus on search input
    setTimeout(() => {
        searchOverlay.querySelector('input').focus();
    }, 100);
});

function createSearchOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'search-overlay';
    overlay.innerHTML = `
        <div class="search-modal">
            <div class="search-header">
                <h3>Search NFTs</h3>
                <button class="close-search">&times;</button>
            </div>
            <div class="search-input-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                </svg>
                <input type="text" placeholder="Search for NFTs, collections, or artists..." />
            </div>
            <div class="search-suggestions">
                <h4>Popular Searches</h4>
                <div class="suggestion-tags">
                    <span class="tag">CryptoPunks</span>
                    <span class="tag">Bored Apes</span>
                    <span class="tag">Art Blocks</span>
                    <span class="tag">Digital Art</span>
                </div>
            </div>
        </div>
    `;
    
    // Add styles
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(10px);
        z-index: 2000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const modal = overlay.querySelector('.search-modal');
    modal.style.cssText = `
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 20px;
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        transform: translateY(20px);
        transition: transform 0.3s ease;
    `;
    
    // Animate in
    setTimeout(() => {
        overlay.style.opacity = '1';
        modal.style.transform = 'translateY(0)';
    }, 100);
    
    // Close functionality
    overlay.querySelector('.close-search').addEventListener('click', () => {
        closeSearchOverlay(overlay);
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeSearchOverlay(overlay);
        }
    });
    
    // Search functionality
    const input = overlay.querySelector('input');
    input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        // In a real app, this would filter actual NFT data
        console.log('Searching for:', query);
    });
    
    return overlay;
}

function closeSearchOverlay(overlay) {
    overlay.style.opacity = '0';
    overlay.querySelector('.search-modal').style.transform = 'translateY(20px)';
    setTimeout(() => {
        document.body.removeChild(overlay);
    }, 300);
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #4ade80, #22c55e)' : 'linear-gradient(135deg, #667eea, #764ba2)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.collection-card, .nft-item, .stat');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add stagger animation
    animatedElements.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.1}s`;
    });
});

// Mobile Menu Toggle (for responsive design)
function createMobileMenu() {
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
    `;
    
    mobileMenuBtn.style.cssText = `
        display: none;
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0.5rem;
    `;
    
    const navCenter = document.querySelector('.nav-center');
    navCenter.parentNode.insertBefore(mobileMenuBtn, navCenter);
    
    mobileMenuBtn.addEventListener('click', () => {
        navCenter.classList.toggle('mobile-active');
    });
    
    // Add mobile menu styles
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .mobile-menu-btn {
                display: block !important;
            }
            
            .nav-center {
                position: fixed;
                top: 70px;
                left: 0;
                right: 0;
                background: rgba(0, 0, 0, 0.95);
                backdrop-filter: blur(10px);
                padding: 2rem;
                transform: translateY(-100%);
                transition: transform 0.3s ease;
                z-index: 999;
            }
            
            .nav-center.mobile-active {
                transform: translateY(0);
            }
            
            .nav-menu {
                flex-direction: column;
                gap: 1rem;
            }
            
            .nav-link {
                padding: 1rem;
                border-radius: 8px;
                text-align: center;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize mobile menu
createMobileMenu();

// Loading State for NFT Items
function simulateLoading() {
    nftItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('loaded');
        }, index * 200);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    simulateLoading();
    
    // Add hover effects to collection cards
    const collectionCards = document.querySelectorAll('.collection-card');
    collectionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - scrolled / 800;
    }
});

// Dynamic Year in Footer
const currentYear = new Date().getFullYear();
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    footerYear.textContent = footerYear.textContent.replace('2024', currentYear);
}
