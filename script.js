class CryptoCalculator {
    constructor() {
        this.displayElement = document.querySelector('.display-text');
        this.statusDot = document.getElementById('statusDot');
        this.statusText = document.getElementById('statusText');
        
        // Expression complète affichée
        this.displayExpression = '0';
        // Valeurs pour le calcul
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = '';
        this.waitingForOperand = false;
        this.shouldResetDisplay = false;
        // Indique si on est en train de construire une expression
        this.buildingExpression = false;
        
        // Prix des cryptomonnaies
        this.cryptoPrices = {};
        this.updateInterval = null;
        
        // Configuration des cryptomonnaies
        this.cryptoConfig = {
            'bitcoin': { symbol: 'BTC', name: 'Bitcoin' },
            'ethereum': { symbol: 'ETH', name: 'Ethereum' },
            'ripple': { symbol: 'XRP', name: 'Ripple' },
            'tether': { symbol: 'USDT', name: 'Tether' },
            'binancecoin': { symbol: 'BNB', name: 'BNB' },
            'solana': { symbol: 'SOL', name: 'Solana' },
            'dogecoin': { symbol: 'DOGE', name: 'Dogecoin' },
            'bittensor': { symbol: 'TAO', name: 'Bittensor' },
            'the-open-network': { symbol: 'TON', name: 'Toncoin' }
        };
        
        this.init();
        
        
    }

    async init() {
        this.updateStatus('Connexion...', 'connecting');
        await this.fetchCryptoPrices();
        this.startPriceUpdates();
    }

    updateStatus(text, status) {
        this.statusText.textContent = text;
        this.statusDot.className = `status-dot ${status}`;
    }

    async fetchCryptoPrices() {
        try {
            const cryptoIds = Object.keys(this.cryptoConfig).join(',');
            const response = await fetch(
                `https://api.coingecko.com/api/v3/simple/price?ids=${cryptoIds}&vs_currencies=usd&include_24hr_change=true`
            );
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Mettre à jour les prix
            for (const [cryptoId, priceData] of Object.entries(data)) {
                if (priceData.usd) {
                    this.cryptoPrices[cryptoId] = priceData.usd;
                }
            }
            
            this.updateStatus('connected', 'connected');
            this.highlightPriceChanges();
            
        } catch (error) {
            console.error('Erreur lors de la récupération des prix:', error);
            this.updateStatus('Erreur connexion', 'error');
            
            // Réessayer après 5 secondes en cas d'erreur
            setTimeout(() => this.fetchCryptoPrices(), 5000);
        }
    }

    highlightPriceChanges() {
        // Ajouter une animation visuelle aux boutons crypto
        document.querySelectorAll('.btn.crypto').forEach(btn => {
            btn.classList.add('price-update');
            setTimeout(() => btn.classList.remove('price-update'), 500);
        });
    }

    startPriceUpdates() {
        // Mettre à jour les prix toutes les 10 secondes
        this.updateInterval = setInterval(() => {
            this.fetchCryptoPrices();
        }, 10000);
    }

    stopPriceUpdates() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
    }

    updateDisplay() {
        let displayText = this.displayExpression;
        
        // Limiter l'affichage à 26 caractères maximum
        if (displayText.length > 26) {
            // Tronquer le début de l'expression pour garder la fin visible
            displayText = '...' + displayText.substring(displayText.length - 23);
        }
        
        this.displayElement.textContent = displayText;
        
        // Ajuster la taille du texte selon la longueur
        this.displayElement.className = 'display-text';
        if (displayText.length > 12) {
            this.displayElement.classList.add('small-text');
        }
        if (displayText.length > 20) {
            this.displayElement.classList.add('very-small-text');
        }
        
        // Ajouter classe crypto-price si c'est un prix de crypto
        if (this.isCryptoPrice(this.currentInput)) {
            this.displayElement.classList.add('crypto-price');
        }
    }

    isCryptoPrice(value) {
        const num = parseFloat(value);
        return Object.values(this.cryptoPrices).some(price => 
            Math.abs(price - num) < 0.000001
        );
    }

    isOperator(value) {
        return ['+', '-', '×', '÷', '%'].includes(value);
    }

    inputCryptoPrice(cryptoId) {
        const price = this.cryptoPrices[cryptoId];
        
        if (price !== undefined) {
            const priceStr = price.toString();
            
            if (this.shouldResetDisplay || this.displayExpression === '0') {
                // Nouvelle expression
                this.displayExpression = priceStr;
                this.currentInput = priceStr;
                this.buildingExpression = true;
            } else if (this.waitingForOperand) {
                // Ajouter après un opérateur
                this.displayExpression += priceStr;
                this.currentInput = priceStr;
            } else {
                // Remplacer la valeur actuelle
                this.displayExpression = this.displayExpression.substring(0, this.displayExpression.length - this.currentInput.length) + priceStr;
                this.currentInput = priceStr;
            }
            
            this.waitingForOperand = false;
            this.shouldResetDisplay = false;
            this.updateDisplay();
            
            // Animation visuelle du bouton cliqué
            const button = document.querySelector(`[data-crypto="${cryptoId}"]`);
            if (button) {
                button.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    button.style.transform = '';
                }, 150);
            }
        } else {
            this.updateStatus('Prix indisponible', 'error');
            setTimeout(() => {
                this.updateStatus('En ligne', 'connected');
            }, 2000);
        }
    }

    inputNumber(number) {
        if (this.shouldResetDisplay || this.displayExpression === '0') {
            // Nouvelle expression
            this.displayExpression = number;
            this.currentInput = number;
            this.buildingExpression = true;
        } else if (this.waitingForOperand) {
            // Ajouter après un opérateur
            this.displayExpression += number;
            this.currentInput = number;
            this.waitingForOperand = false;
        } else {
            // Ajouter à la valeur actuelle
            if (this.currentInput.length < 15) { // Limite pour éviter les nombres trop longs
                this.displayExpression += number;
                this.currentInput += number;
            }
        }
        
        this.shouldResetDisplay = false;
        this.updateDisplay();
    }

    inputDecimal() {
        if (this.shouldResetDisplay || this.displayExpression === '0') {
            // Nouvelle expression
            this.displayExpression = '0.';
            this.currentInput = '0.';
            this.buildingExpression = true;
        } else if (this.waitingForOperand) {
            // Ajouter après un opérateur
            this.displayExpression += '0.';
            this.currentInput = '0.';
            this.waitingForOperand = false;
        } else if (this.currentInput.indexOf('.') === -1) {
            // Ajouter le point décimal si pas déjà présent
            this.displayExpression += '.';
            this.currentInput += '.';
        }
        
        this.shouldResetDisplay = false;
        this.updateDisplay();
    }

    inputOperator(nextOperator) {
        const inputValue = parseFloat(this.currentInput);

        // Si on a déjà un opérateur et qu'on n'attend pas d'opérande, calculer d'abord
        if (this.operator && !this.waitingForOperand && this.previousInput !== '') {
            const currentValue = this.previousInput;
            const newValue = this.performCalculation(currentValue, inputValue, this.operator);
            this.previousInput = newValue;
            // On ne met pas à jour l'affichage ici, on continue à construire l'expression
        } else {
            this.previousInput = inputValue;
        }

        // Ajouter l'opérateur à l'expression affichée
        if (this.shouldResetDisplay || this.displayExpression === '0') {
            this.displayExpression = this.currentInput + nextOperator;
            this.buildingExpression = true;
        } else {
            // Remplacer le dernier opérateur si on en tape un nouveau
            if (this.waitingForOperand && this.isOperator(this.displayExpression.slice(-1))) {
                this.displayExpression = this.displayExpression.slice(0, -1) + nextOperator;
            } else {
                this.displayExpression += nextOperator;
            }
        }
        
        this.operator = nextOperator;
        this.waitingForOperand = true;
        this.shouldResetDisplay = false;
        
        this.updateDisplay();
        this.highlightOperator(nextOperator);
    }

    performCalculation(firstOperand, secondOperand, operator) {
        switch (operator) {
            case '+':
                return firstOperand + secondOperand;
            case '-':
                return firstOperand - secondOperand;
            case '×':
                return firstOperand * secondOperand;
            case '÷':
                return secondOperand !== 0 ? firstOperand / secondOperand : 0;
            case '%':
                return firstOperand % secondOperand;
            default:
                return secondOperand;
        }
    }

    calculate() {
        if (this.operator && this.previousInput !== '' && this.currentInput !== '' && this.buildingExpression) {
            try {
                // Évaluer l'expression complète de manière sécurisée
                const result = this.evaluateExpression(this.displayExpression);
                
                // Afficher le résultat
                this.displayExpression = result.toString();
                this.currentInput = result.toString();
                this.previousInput = '';
                this.operator = '';
                this.waitingForOperand = false;
                this.shouldResetDisplay = true;
                this.buildingExpression = false;
                
                this.updateDisplay();
            } catch (error) {
                this.displayExpression = 'Erreur';
                this.currentInput = '0';
                this.previousInput = '';
                this.operator = '';
                this.waitingForOperand = false;
                this.shouldResetDisplay = true;
                this.buildingExpression = false;
                this.updateDisplay();
            }
        }
        
        this.clearOperatorHighlight();
    }

    evaluateExpression(expression) {
        // Remplacer les symboles par des opérateurs JavaScript
        let jsExpression = expression
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/−/g, '-');
        
        // Évaluation sécurisée basique
        try {
            // Vérifier que l'expression ne contient que des nombres et des opérateurs autorisés
            if (!/^[0-9+\-*/.% ()]+$/.test(jsExpression)) {
                throw new Error('Expression invalide');
            }
            
            return Function(`"use strict"; return (${jsExpression})`)();
        } catch (error) {
            throw new Error('Calcul impossible');
        }
    }

    clearAll() {
        this.displayExpression = '0';
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = '';
        this.waitingForOperand = false;
        this.shouldResetDisplay = false;
        this.buildingExpression = false;
        this.updateDisplay();
        this.clearOperatorHighlight();
    }

    toggleSign() {
        if (this.currentInput !== '0' && !this.isOperator(this.currentInput) && this.buildingExpression) {
            const currentInputLength = this.currentInput.length;
            if (this.currentInput.startsWith('-')) {
                // Enlever le signe négatif
                this.currentInput = this.currentInput.substring(1);
                this.displayExpression = this.displayExpression.substring(0, this.displayExpression.length - currentInputLength) + this.currentInput;
            } else {
                // Ajouter le signe négatif
                this.currentInput = '-' + this.currentInput;
                this.displayExpression = this.displayExpression.substring(0, this.displayExpression.length - currentInputLength) + this.currentInput;
            }
            this.updateDisplay();
        }
    }

    highlightOperator(operator) {
        document.querySelectorAll('.btn.operator').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const operatorButton = Array.from(document.querySelectorAll('.btn.operator')).find(btn => 
            btn.textContent === operator
        );
        if (operatorButton) {
            operatorButton.classList.add('active');
        }
    }

    clearOperatorHighlight() {
        document.querySelectorAll('.btn.operator').forEach(btn => {
            btn.classList.remove('active');
        });
    }
}

// Initialiser la calculatrice crypto
const cryptoCalculator = new CryptoCalculator();

// Fonctions globales pour les événements onclick
function inputCryptoPrice(cryptoId) {
    cryptoCalculator.inputCryptoPrice(cryptoId);
}

function inputNumber(number) {
    cryptoCalculator.inputNumber(number);
}

function inputOperator(operator) {
    cryptoCalculator.inputOperator(operator);
}

function inputDecimal() {
    cryptoCalculator.inputDecimal();
}

function calculate() {
    cryptoCalculator.calculate();
}

function clearAll() {
    cryptoCalculator.clearAll();
}

function toggleSign() {
    cryptoCalculator.toggleSign();
}

// Support du clavier
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        cryptoCalculator.inputNumber(key);
    } else if (key === '.') {
        cryptoCalculator.inputDecimal();
    } else if (key === '+') {
        cryptoCalculator.inputOperator('+');
    } else if (key === '-') {
        cryptoCalculator.inputOperator('-');
    } else if (key === '*') {
        cryptoCalculator.inputOperator('×');
    } else if (key === '/') {
        event.preventDefault();
        cryptoCalculator.inputOperator('÷');
    } else if (key === '%') {
        cryptoCalculator.inputOperator('%');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        cryptoCalculator.calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        cryptoCalculator.clearAll();
    }
});

// Nettoyer les intervalles quand la page se ferme
window.addEventListener('beforeunload', () => {
    cryptoCalculator.stopPriceUpdates();
});
