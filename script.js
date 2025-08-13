// Initialize the page with smooth animations and interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add copy functionality to contract button
    const copyBtn = document.getElementById('copy-btn');
    const contractAddress = document.getElementById('contract-address').textContent;
    
    copyBtn.addEventListener('click', function() {
        navigator.clipboard.writeText(contractAddress).then(() => {
            showToast('Contract address copied to clipboard!');
            // Update button text temporarily
            const originalText = this.innerHTML;
            this.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20,6 9,17 4,12"></polyline>
                </svg>
                Copied!
            `;
            this.style.background = 'rgba(76, 175, 80, 0.3)';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = 'rgba(255, 255, 255, 0.2)';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = contractAddress;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showToast('Contract address copied!');
        });
    });
    
    // Add functionality to join community button
    const joinBtn = document.getElementById('join-btn');
    joinBtn.addEventListener('click', function() {
        window.open('https://x.com/i/communities/1955561269626364268', '_blank');
    });
    
    // Add hover effects to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Fetch live stats
    fetchLiveStats();
    
    // Add entrance animations
    addEntranceAnimations();
});

// Function to format numbers with K, M, B suffixes
function formatNumber(num) {
    if (num >= 1e9) {
        return (num / 1e9).toFixed(2) + 'B';
    } else if (num >= 1e6) {
        return (num / 1e6).toFixed(2) + 'M';
    } else if (num >= 1e3) {
        return (num / 1e3).toFixed(2) + 'K';
    } else {
        return num.toFixed(2);
    }
}

// Function to fetch live stats with CORS proxy fallback
async function fetchLiveStats() {
    const apiUrl = 'https://screener-api.assetdash.com/moby_screener/tokens/details_v2/solana/Gs2iFzwNsmHvQUpBqDsNzsvk6ghxbf9dyd3AXpdDRVtL';
    
    try {
        // Try direct API call first
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        updateStats(data);
    } catch (error) {
        console.error('Direct API call failed:', error);
        
        // Try with CORS proxy as fallback
        try {
            const proxyUrl = `https://cors-anywhere.herokuapp.com/${apiUrl}`;
            const response = await fetch(proxyUrl);
            if (!response.ok) {
                throw new Error('Proxy response was not ok');
            }
            const data = await response.json();
            updateStats(data);
        } catch (proxyError) {
            console.error('Proxy API call also failed:', proxyError);
            
            // Use fallback data
            const fallbackData = {
                stats: {
                    market_cap: 19022.95,
                    liquidity: 18781.94,
                    volume: 184553.83,
                    holders: 171
                }
            };
            updateStats(fallbackData);
            
            // Show user that we're using cached data
            const stats = document.querySelectorAll('.stat-value');
            stats.forEach(stat => {
                stat.style.opacity = '0.7';
                stat.title = 'Using cached data - API unavailable';
            });
        }
    }
}

// Function to update stats display with animations
function updateStats(data) {
    const stats = data.stats;
    
    // Animate each stat value
    const statElements = [
        { id: 'market-cap', value: `$${formatNumber(stats.market_cap)}` },
        { id: 'liquidity', value: `$${formatNumber(stats.liquidity)}` },
        { id: 'volume', value: `$${formatNumber(stats.volume)}` },
        { id: 'holders', value: stats.holders.toLocaleString() }
    ];
    
    statElements.forEach((stat, index) => {
        setTimeout(() => {
            const element = document.getElementById(stat.id);
            element.textContent = stat.value;
            
            // Add success animation
            element.style.transform = 'scale(1.1)';
            element.style.color = '#4CAF50';
            
            setTimeout(() => {
                element.style.transform = 'scale(1)';
                element.style.color = '#ffffff';
            }, 300);
        }, index * 200);
    });
}

// Function to show toast notification
function showToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// Function to add entrance animations
function addEntranceAnimations() {
    const elements = [
        '.hero-title',
        '.hero-subtitle',
        '.contract-card',
        '.stats-grid',
        '.cta-btn',
        '.visual-card'
    ];
    
    elements.forEach((selector, index) => {
        const element = document.querySelector(selector);
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 200);
        }
    });
}

// Refresh stats every 30 seconds
setInterval(fetchLiveStats, 30000);

// Add smooth scroll behavior
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all internal links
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
});
