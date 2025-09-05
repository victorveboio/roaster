// Pricing plans component for RosterMasters
function createPricingPlans() {
    const plansContainer = document.createElement('div');
    plansContainer.className = 'pricing-plans';
    
    const plans = [
        {
            name: 'Basic',
            price: '$19',
            period: '/month',
            description: 'Perfect for small teams',
            features: [
                'Up to 10 users',
                'Basic scheduling',
                'Email support',
                'Mobile app access',
                'Time-off tracking'
            ],
            popular: false
        },
        {
            name: 'Pro',
            price: '$49',
            period: '/month',
            description: 'Best for growing businesses',
            features: [
                'Unlimited users',
                'Advanced analytics',
                'Priority support',
                'Custom integrations',
                'Automated notifications',
                'Conflict detection'
            ],
            popular: true
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            period: 'quote',
            description: 'For large organizations',
            features: [
                'Everything in Pro',
                'Dedicated support',
                'Custom integrations',
                'SSO authentication',
                'Advanced reporting',
                'API access'
            ],
            popular: false
        }
    ];
    
    plansContainer.innerHTML = `
        <div class="plans-grid">
            ${plans.map(plan => `
                <div class="plan-card ${plan.popular ? 'popular' : ''}">
                    ${plan.popular ? '<div class="plan-badge">Most Popular</div>' : ''}
                    <div class="plan-header">
                        <h3 class="plan-name">${plan.name}</h3>
                        <div class="plan-price">
                            <span class="price">${plan.price}</span>
                            <span class="period">${plan.period}</span>
                        </div>
                        <p class="plan-description">${plan.description}</p>
                    </div>
                    <div class="plan-features">
                        <ul>
                            ${plan.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="plan-action">
                        <button class="plan-button ${plan.popular ? 'primary' : 'secondary'}">
                            ${plan.name === 'Enterprise' ? 'Contact Sales' : 'Choose Plan'}
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    return plansContainer;
}

// Initialize pricing plans
function initPricingPlans() {
    const pricingContainer = document.getElementById('pricing-container');
    if (pricingContainer) {
        pricingContainer.appendChild(createPricingPlans());
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initPricingPlans);