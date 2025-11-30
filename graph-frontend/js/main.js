// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const visualizations = document.querySelectorAll('.visualization');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // Update active button
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show target visualization
            visualizations.forEach(viz => {
                viz.classList.remove('active');
                if (viz.id === target) {
                    viz.classList.add('active');
                }
            });
            
            // Load data for the selected visualization
            setTimeout(() => {
                loadVisualizationData(target);
            }, 100);
        });
    });
    
    // Load initial data for graph
    loadVisualizationData('graph');
});

function loadVisualizationData(type) {
    switch(type) {
        case 'graph':
            loadGraph();
            break;
        case 'tree':
            loadTree();
            break;
        case 'linkedlist':
            loadLinkedList();
            break;
        case 'stack':
            loadStack();
            break;
        case 'queue':
            loadQueue();
            break;
    }
}

// Utility function for API calls with better error handling
async function apiCall(url, options = {}) {
    try {
        const baseUrl = 'http://localhost:8080';
        const fullUrl = url.startsWith('http') ? url : `${baseUrl}${url}`;
        
        const response = await fetch(fullUrl, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Check if backend returned an error
        if (data.error) {
            throw new Error(data.error);
        }
        
        return data;
    } catch (error) {
        console.error('API call failed:', error);
        throw new Error(`Operation failed: ${error.message}`);
    }
}