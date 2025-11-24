/**
 * Azure Virtual Desktop Information Agent - Query Interface
 * Handles natural language queries and displays analysis results
 */

class AVDAgent {
    constructor() {
        this.currentQuery = '';
        this.isProcessing = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadPendingQuestion();
    }

    setupEventListeners() {
        const runButton = document.getElementById('runQuery');
        const questionInput = document.getElementById('question');

        if (runButton) {
            runButton.addEventListener('click', () => this.processQuery());
        }

        if (questionInput) {
            // Allow Enter key to submit (Shift+Enter for new line)
            questionInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.processQuery();
                }
            });
        }
    }

    loadPendingQuestion() {
        // Check if there's a question from the home page
        const pendingQuestion = localStorage.getItem('avd-question');
        if (pendingQuestion) {
            const questionInput = document.getElementById('question');
            if (questionInput) {
                questionInput.value = pendingQuestion;
            }
            // Clear the stored question
            localStorage.removeItem('avd-question');
            
            // Auto-run the query after a brief delay
            setTimeout(() => {
                this.processQuery();
            }, 500);
        }
    }

    async processQuery() {
        if (this.isProcessing) return;

        const questionInput = document.getElementById('question');
        const query = questionInput.value.trim();

        if (!query) {
            this.showError('Please enter a question about your AVD environment.');
            return;
        }

        this.currentQuery = query;
        this.isProcessing = true;

        try {
            // Show loading state
            this.showLoading();

            // Analyze the query
            const analysis = await this.analyzeQuery(query);
            
            // Show analysis results
            this.displayAnalysis(analysis);

            // Simulate workflow execution
            const results = await this.executeWorkflow(analysis);
            
            // Show execution results
            this.displayResults(results);

        } catch (error) {
            console.error('Query processing error:', error);
            this.showError('An error occurred while processing your query. Please try again.');
        } finally {
            this.isProcessing = false;
            this.hideLoading();
        }
    }

    showLoading() {
        const runButton = document.getElementById('runQuery');
        if (runButton) {
            runButton.innerHTML = '<span class="button-icon">⏳</span> Processing...';
            runButton.disabled = true;
        }
    }

    hideLoading() {
        const runButton = document.getElementById('runQuery');
        if (runButton) {
            runButton.innerHTML = '<span class="button-icon">▶️</span> Run';
            runButton.disabled = false;
        }
    }

    async analyzeQuery(query) {
        // Simulate API call delay
        await this.sleep(1000);

        // Simple query analysis based on keywords
        const analysis = {
            workflow: 'Inventory Details',
            scopeFilters: [],
            resourceType: 'Microsoft.DesktopVirtualization/hostPools',
            resourceName: 'BHS-OrgConn-VIRT-AVD-00072'
        };

        // Analyze for subscription mentions
        const subscriptionMatch = query.match(/subscription\s+([a-zA-Z0-9-]+)/i);
        if (subscriptionMatch) {
            analysis.scopeFilters.push({
                type: 'subscription',
                value: subscriptionMatch[1]
            });
        }

        // Analyze for app group type
        if (query.toLowerCase().includes('desktop')) {
            analysis.hostPoolConfigFilters = [{
                type: 'appGroups',
                value: 'Desktop'
            }];
        }

        // Analyze for health queries
        if (query.toLowerCase().includes('health') || query.toLowerCase().includes('unhealthy')) {
            analysis.workflow = 'Health Monitoring';
        }

        return analysis;
    }

    async executeWorkflow(analysis) {
        // Simulate workflow execution delay
        await this.sleep(1500);

        const results = {
            totalResources: Math.floor(Math.random() * 200) + 50,
            filteredResources: Math.floor(Math.random() * 50) + 20,
            activeFilters: analysis.scopeFilters.length + (analysis.hostPoolConfigFilters?.length || 0),
            resources: [{
                name: 'vdpool-virt-avd-prd-eastus-001',
                environment: 'BEACH - Production',
                resourceGroup: 'rg-virt-avd-prd-eastus-020',
                subscription: analysis.scopeFilters.find(f => f.type === 'subscription')?.value || 'c8e65edd-8893-4f4d-bedf-976576266244d',
                location: 'eastus',
                configuration: {
                    hostPoolType: 'Pooled',
                    loadBalancer: 'BreadthFirst',
                    maxSessionLimit: 15,
                    preferredAppGroup: 'Desktop'
                }
            }]
        };

        return results;
    }

    displayAnalysis(analysis) {
        const analysisSection = document.getElementById('analysisResult');
        if (!analysisSection) return;

        // Update the analysis details
        this.updateDetailRow('Workflow', analysis.workflow, 'workflow-badge');
        
        // Update scope filters
        if (analysis.scopeFilters.length > 0) {
            const scopeFilter = analysis.scopeFilters[0];
            this.updateDetailRow('Scope Filters', scopeFilter.value, 'scope-badge', scopeFilter.type);
        }

        // Update host pool config filters
        if (analysis.hostPoolConfigFilters && analysis.hostPoolConfigFilters.length > 0) {
            const configFilter = analysis.hostPoolConfigFilters[0];
            this.updateDetailRow('Host Pool Config Filters', `App Groups: ${configFilter.value}`, 'config-badge');
        }

        // Show the analysis section
        analysisSection.style.display = 'block';
        analysisSection.classList.add('fade-in');
    }

    displayResults(results) {
        const resultsSection = document.getElementById('workflowResults');
        if (!resultsSection) return;

        // Update statistics
        this.updateStatistic('Total Resources Found', results.totalResources);
        this.updateStatistic('Filtered Resources', results.filteredResources);
        this.updateStatistic('Active Filters', results.activeFilters);

        // Show the results section
        setTimeout(() => {
            resultsSection.style.display = 'block';
            resultsSection.classList.add('fade-in');
        }, 500);
    }

    updateDetailRow(label, value, badgeClass, prefix = '') {
        const rows = document.querySelectorAll('.detail-row');
        rows.forEach(row => {
            const labelElement = row.querySelector('.detail-label');
            if (labelElement && labelElement.textContent === label) {
                const valueElement = row.querySelector('.detail-value');
                if (valueElement) {
                    if (badgeClass) {
                        valueElement.innerHTML = `<span class="${badgeClass}">${prefix}</span>`;
                        if (value) {
                            valueElement.innerHTML += ` <span class="detail-text">${value}</span>`;
                        }
                    } else {
                        valueElement.textContent = value;
                    }
                }
            }
        });
    }

    updateStatistic(label, value) {
        const statCards = document.querySelectorAll('.stat-card');
        statCards.forEach(card => {
            const labelElement = card.querySelector('.stat-label');
            if (labelElement && labelElement.textContent === label) {
                const numberElement = card.querySelector('.stat-number');
                if (numberElement) {
                    this.animateNumber(numberElement, parseInt(numberElement.textContent) || 0, value);
                }
            }
        });
    }

    animateNumber(element, start, end) {
        const duration = 1000;
        const startTime = Date.now();
        
        const updateNumber = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(start + (end - start) * progress);
            
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }
        };
        
        requestAnimationFrame(updateNumber);
    }

    showError(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 24px;
            background-color: #d13438;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-weight: 600;
            z-index: 1000;
            max-width: 400px;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 5000);
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize agent when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const agent = new AVDAgent();
    console.log('AVD Agent initialized');
});