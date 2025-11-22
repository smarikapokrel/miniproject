class UniverseExplorer {
    constructor() {
        this.apiUrl = '/api/celestial-bodies';
        this.fetchButton = document.getElementById('fetchData');
        this.clearButton = document.getElementById('clearData');
        this.loadingElement = document.getElementById('loading');
        this.dataContainer = document.getElementById('dataContainer');
        
        this.initEventListeners();
    }

    initEventListeners() {
        this.fetchButton.addEventListener('click', () => this.fetchCelestialData());
        this.clearButton.addEventListener('click', () => this.clearData());
    }

    async fetchCelestialData() {
        try {
            this.showLoading(true);
            this.fetchButton.disabled = true;
            
            const data = await this.makeApiRequest();
            this.displayCelestialData(data);
            
        } catch (error) {
            this.showError('Failed to fetch cosmic data. Please try again.');
            console.error('Error fetching data:', error);
        } finally {
            this.showLoading(false);
            this.fetchButton.disabled = false;
        }
    }

    async makeApiRequest() {
        const response = await fetch(this.apiUrl);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    }

    displayCelestialData(data) {
        if (!data || data.length === 0) {
            this.dataContainer.innerHTML = '<p class="no-data">No cosmic data found. The universe is mysterious!</p>';
            return;
        }

        const cardsHTML = data.map(item => this.createCelestialCard(item)).join('');
        this.dataContainer.innerHTML = cardsHTML;
        
        // Add entrance animation
        this.animateCards();
    }

    createCelestialCard(celestial) {
        // Simple image handling - show image if available
        const imageHtml = celestial.image ? 
            `<div class="celestial-image">
                <img src="/images/${celestial.image}" alt="${celestial.name}">
            </div>` :
            `<div class="celestial-image">
                <div class="no-image">🌌</div>
            </div>`;

        return `
            <div class="celestial-card" data-id="${celestial.id}">
                ${imageHtml}
                
                <h3>${celestial.name}</h3>
                <span class="type-badge">${celestial.type}</span>
                
                <div class="celestial-info">
                    <div class="info-item">
                        <span class="info-label">Distance:</span>
                        <span class="info-value">${celestial.distance}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Diameter:</span>
                        <span class="info-value">${celestial.diameter}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Discovered:</span>
                        <span class="info-value">${celestial.discoveryYear}</span>
                    </div>
                </div>
                
                <p>${celestial.description}</p>
                
                <div class="fun-fact">
                    <strong>Cosmic Fact:</strong> ${celestial.funFact}
                </div>
            </div>
        `;
    }

    animateCards() {
        const cards = this.dataContainer.querySelectorAll('.celestial-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }

    showLoading(show) {
        const buttonText = this.fetchButton.querySelector('.button-text');
        const buttonLoader = this.fetchButton.querySelector('.button-loader');
        
        if (show) {
            this.loadingElement.style.display = 'block';
            buttonText.style.display = 'none';
            buttonLoader.style.display = 'inline';
        } else {
            this.loadingElement.style.display = 'none';
            buttonText.style.display = 'inline';
            buttonLoader.style.display = 'none';
        }
    }

    clearData() {
        this.dataContainer.innerHTML = '';
    }

    showError(message) {
        this.dataContainer.innerHTML = `
            <div class="error-message">
                <h3>🚨 Cosmic Interference Detected</h3>
                <p>${message}</p>
                <p><small>Check your connection and try again</small></p>
            </div>
        `;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new UniverseExplorer();
});