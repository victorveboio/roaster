// Header component for RosterMasters
function createHeader() {
    const header = document.createElement('header');
    header.className = 'site-header';
    
    header.innerHTML = `
        <nav class="navbar">
            <div class="nav-container">
                <div class="nav-logo">
                    <a href="/">
                        <span class="logo-text">RosterMasters</span>
                    </a>
                </div>
                
                <div class="nav-menu" id="nav-menu">
                    <ul class="nav-list">
                        <li class="nav-item">
                            <a href="/" class="nav-link">Home</a>
                        </li>
                        <li class="nav-item">
                            <a href="/features/" class="nav-link">Features</a>
                        </li>
                        <li class="nav-item">
                            <a href="/pricing/" class="nav-link">Pricing</a>
                        </li>
                        <li class="nav-item">
                            <a href="/about/" class="nav-link">About</a>
                        </li>
                        <li class="nav-item">
                            <a href="/contact/" class="nav-link">Contact</a>
                        </li>
                    </ul>
                </div>
                
                <div class="nav-toggle" id="nav-toggle">
                    <span class="bar"></span>
                    <span class="bar"></span>
                    <span class="bar"></span>
                </div>
            </div>
        </nav>
    `;
    
    return header;
}

// Initialize header
function initHeader() {
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        headerContainer.appendChild(createHeader());
        
        // Add mobile menu toggle functionality
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
            
            // Close menu when clicking on a link
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                });
            });
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initHeader);