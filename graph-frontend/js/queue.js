let queueData = [];

async function loadQueue() {
    queueData = await apiCall('http://localhost:8080/api/queue');
    renderQueue();
}

async function enqueue() {
    const value = document.getElementById('queue-value').value.trim();
    
    if (value) {
        queueData = await apiCall('http://localhost:8080/api/queue/enqueue', {
            method: 'POST',
            body: JSON.stringify({ value })
        });
        document.getElementById('queue-value').value = '';
        renderQueue();
    }
}

async function dequeue() {
    if (queueData.length > 0) {
        // Animate removal
        const queueContainer = document.getElementById('queue-container');
        if (queueContainer.firstChild) {
            queueContainer.firstChild.classList.add('node-removed');
            setTimeout(async () => {
                queueData = await apiCall('http://localhost:8080/api/queue/dequeue', {
                    method: 'POST'
                });
                renderQueue();
            }, 500);
        }
    }
}

async function clearQueue() {
    while (queueData.length > 0) {
        await apiCall('http://localhost:8080/api/queue/dequeue', {
            method: 'POST'
        });
    }
    loadQueue();
}

function renderQueue() {
    const container = document.getElementById('queue-container');
    container.innerHTML = '';
    container.className = 'queue-container';
    
    if (queueData.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666;">Queue is empty</p>';
        return;
    }
    
    queueData.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'queue-item';
        if (index === 0) {
            itemElement.classList.add('queue-front');
        }
        if (index === queueData.length - 1) {
            itemElement.classList.add('queue-rear');
        }
        itemElement.textContent = item;
        itemElement.style.animationDelay = `${index * 0.1}s`;
        container.appendChild(itemElement);
    });
}