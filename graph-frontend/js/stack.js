let stackData = [];

async function loadStack() {
    stackData = await apiCall('http://localhost:8080/api/stack');
    renderStack();
}

async function push() {
    const value = document.getElementById('stack-value').value.trim();
    
    if (value) {
        stackData = await apiCall('http://localhost:8080/api/stack/push', {
            method: 'POST',
            body: JSON.stringify({ value })
        });
        document.getElementById('stack-value').value = '';
        renderStack();
    }
}

async function pop() {
    if (stackData.length > 0) {
        // Animate removal
        const stackContainer = document.getElementById('stack-container');
        if (stackContainer.lastChild) {
            stackContainer.lastChild.classList.add('node-removed');
            setTimeout(async () => {
                stackData = await apiCall('http://localhost:8080/api/stack/pop', {
                    method: 'POST'
                });
                renderStack();
            }, 500);
        }
    }
}

async function clearStack() {
    while (stackData.length > 0) {
        await apiCall('http://localhost:8080/api/stack/pop', {
            method: 'POST'
        });
    }
    loadStack();
}

function renderStack() {
    const container = document.getElementById('stack-container');
    container.innerHTML = '';
    container.className = 'stack-container';
    
    if (stackData.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666;">Stack is empty</p>';
        return;
    }
    
    stackData.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'stack-item';
        if (index === stackData.length - 1) {
            itemElement.classList.add('stack-top');
        }
        itemElement.textContent = item;
        itemElement.style.animationDelay = `${(stackData.length - 1 - index) * 0.1}s`;
        container.appendChild(itemElement);
    });
}