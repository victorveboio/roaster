// Footer component for RosterMasters
function createFooter() {
    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    
    footer.innerHTML = `
        <div class="footer-container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3 class="footer-title">RosterMasters</h3>
                    <p class="footer-description">Smart shift planning that improves productivity and team satisfaction.</p>
                    <div class="footer-contact">
                        <p>Email: hello@rostermasters.org</p>
                        <p>Phone: +1 (800) 888-1234</p>
                    </div>
                </div>
                
                <div class="footer-section">
                    <h4 class="footer-heading">Product</h4>
                    <ul class="footer-links">
                        <li><a href="/features/">Features</a></li>
                        <li><a href="/pricing/">Pricing</a></li>
                    </ul>
                </div>
                
                <div class="footer-section">
                    <h4 class="footer-heading">Company</h4>
                    <ul class="footer-links">
                        <li><a href="/about/">About</a></li>
                        <li><a href="/contact/">Contact</a></li>
                    </ul>
                </div>
                
                <div class="footer-section">
                    <h4 class="footer-heading">Legal</h4>
                    <ul class="footer-links">
                        <li><a href="/privacy/">Privacy Policy</a></li>
                        <li><a href="/terms/">Terms & Conditions</a></li>
                    </ul>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; 2025 RosterMasters. All rights reserved.</p>
            </div>
        </div>
    `;
    
    return footer;
}

// Initialize footer
function initFooter() {
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        footerContainer.appendChild(createFooter());
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initFooter);